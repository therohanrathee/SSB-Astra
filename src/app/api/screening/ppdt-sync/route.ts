import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

// Temporary sync store for active PPDT desktop <-> mobile upload sessions (TTL: 10 minutes)
interface PPDTSyncRecord {
  sessionId: string;
  imageBase64: string;
  mimeType: string;
  latencySeconds: number;
  uploadedAt: number;
}

const SYNC_TTL_MS = 10 * 60 * 1000;
const STORAGE_BUCKET = "ppdt-sync-temp";

declare global {
  var __ppdtSyncCache: Map<string, PPDTSyncRecord> | undefined;
}

function getSyncCache(): Map<string, PPDTSyncRecord> {
  if (!globalThis.__ppdtSyncCache) {
    globalThis.__ppdtSyncCache = new Map<string, PPDTSyncRecord>();
  }
  const now = Date.now();
  for (const [key, record] of globalThis.__ppdtSyncCache.entries()) {
    if (now - record.uploadedAt > SYNC_TTL_MS) {
      globalThis.__ppdtSyncCache.delete(key);
    }
  }
  return globalThis.__ppdtSyncCache;
}

function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  return Boolean(
    url &&
      key &&
      !url.includes("placeholder.supabase.co") &&
      !key.includes("placeholder-service-key")
  );
}

function isValidSessionId(sessionId: string): boolean {
  return /^[a-zA-Z0-9_-]{6,80}$/.test(sessionId);
}

async function saveToSupabaseStorage(record: PPDTSyncRecord): Promise<void> {
  if (!isSupabaseConfigured()) return;
  try {
    const payload = JSON.stringify(record);
    const { error } = await supabaseAdmin.storage
      .from(STORAGE_BUCKET)
      .upload(`${record.sessionId}.json`, payload, {
        contentType: "application/json",
        upsert: true,
      });

    if (error && /not found/i.test(error.message || "")) {
      await supabaseAdmin.storage.createBucket(STORAGE_BUCKET, { public: false });
      await supabaseAdmin.storage
        .from(STORAGE_BUCKET)
        .upload(`${record.sessionId}.json`, payload, {
          contentType: "application/json",
          upsert: true,
        });
    }
  } catch (err) {
    console.warn("Supabase temporary storage sync fallback:", err);
  }
}

async function loadFromSupabaseStorage(sessionId: string): Promise<PPDTSyncRecord | null> {
  if (!isSupabaseConfigured()) return null;
  try {
    const { data, error } = await supabaseAdmin.storage
      .from(STORAGE_BUCKET)
      .download(`${sessionId}.json`);
    if (error || !data) return null;

    const text = await data.text();
    const record: PPDTSyncRecord = JSON.parse(text);
    if (Date.now() - record.uploadedAt > SYNC_TTL_MS) {
      await deleteFromSupabaseStorage(sessionId);
      return null;
    }
    return record;
  } catch {
    return null;
  }
}

async function deleteFromSupabaseStorage(sessionId: string): Promise<void> {
  if (!isSupabaseConfigured()) return;
  try {
    await supabaseAdmin.storage.from(STORAGE_BUCKET).remove([`${sessionId}.json`]);
  } catch {
    // Non-fatal cleanup
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { sessionId, imageBase64, mimeType, latencySeconds } = body;

    if (!sessionId || typeof sessionId !== "string" || !isValidSessionId(sessionId)) {
      return NextResponse.json(
        { error: "Invalid or missing sessionId" },
        { status: 400 }
      );
    }

    if (!imageBase64 || typeof imageBase64 !== "string") {
      return NextResponse.json(
        { error: "Missing imageBase64 payload" },
        { status: 400 }
      );
    }

    if (imageBase64.length > 8 * 1024 * 1024) {
      return NextResponse.json(
        { error: "Image payload too large" },
        { status: 413 }
      );
    }

    const record: PPDTSyncRecord = {
      sessionId,
      imageBase64,
      mimeType: typeof mimeType === "string" && mimeType ? mimeType : "image/jpeg",
      latencySeconds: typeof latencySeconds === "number" ? latencySeconds : 0,
      uploadedAt: Date.now(),
    };

    getSyncCache().set(sessionId, record);
    await saveToSupabaseStorage(record);

    return NextResponse.json({ success: true, sessionId });
  } catch (error) {
    console.error("PPDT Sync POST error:", error);
    return NextResponse.json(
      { error: "Failed to store PPDT sync upload" },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("session") || "";

  if (!isValidSessionId(sessionId)) {
    return NextResponse.json({ error: "Invalid or missing session parameter" }, { status: 400 });
  }

  const cache = getSyncCache();
  let record = cache.get(sessionId) || null;

  if (!record) {
    record = await loadFromSupabaseStorage(sessionId);
    if (record) {
      cache.set(sessionId, record);
    }
  }

  if (!record) {
    return NextResponse.json({ status: "waiting" });
  }

  return NextResponse.json({
    status: "ready",
    imageBase64: record.imageBase64,
    mimeType: record.mimeType,
    latencySeconds: record.latencySeconds,
  });
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("session") || "";

  if (!isValidSessionId(sessionId)) {
    return NextResponse.json({ error: "Invalid or missing session parameter" }, { status: 400 });
  }

  getSyncCache().delete(sessionId);
  await deleteFromSupabaseStorage(sessionId);

  return NextResponse.json({ deleted: true });
}
