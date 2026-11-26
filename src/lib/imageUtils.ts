"use client";

export interface CompressedImageResult {
  dataUrl: string;
  base64: string;
  mimeType: string;
}

/**
 * Compresses and normalizes a browser File (photo/scan) to a crisp JPEG
 * under ~1600px max dimension so uploads stay reliable within serverless body limits.
 */
export async function compressImageFile(
  file: File,
  maxDimension: number = 1600,
  quality: number = 0.82
): Promise<CompressedImageResult> {
  const rawDataUrl = await readFileAsDataUrl(file);

  try {
    const img = await loadImage(rawDataUrl);
    let targetW = img.naturalWidth || img.width;
    let targetH = img.naturalHeight || img.height;

    if (!targetW || !targetH) {
      return {
        dataUrl: rawDataUrl,
        base64: rawDataUrl.split(",")[1] || "",
        mimeType: file.type || "image/jpeg"
      };
    }

    if (targetW > maxDimension || targetH > maxDimension) {
      if (targetW >= targetH) {
        targetH = Math.round((targetH * maxDimension) / targetW);
        targetW = maxDimension;
      } else {
        targetW = Math.round((targetW * maxDimension) / targetH);
        targetH = maxDimension;
      }
    }

    const canvas = document.createElement("canvas");
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      return {
        dataUrl: rawDataUrl,
        base64: rawDataUrl.split(",")[1] || "",
        mimeType: file.type || "image/jpeg"
      };
    }

    // White background prevents transparent PNGs turning black in JPEG
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(img, 0, 0, targetW, targetH);

    const compressedDataUrl = canvas.toDataURL("image/jpeg", quality);
    return {
      dataUrl: compressedDataUrl,
      base64: compressedDataUrl.split(",")[1] || "",
      mimeType: "image/jpeg"
    };
  } catch {
    return {
      dataUrl: rawDataUrl,
      base64: rawDataUrl.split(",")[1] || "",
      mimeType: file.type || "image/jpeg"
    };
  }
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error("Failed to read image file"));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("Failed to decode image"));
    img.src = src;
  });
}
