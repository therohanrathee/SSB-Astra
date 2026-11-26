import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";
import { getScenarioById } from "@/data/ppdt/scenarios";
import { PPDTEvaluationResult, PPDTScenario } from "@/data/ppdt/types";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";

    let scenarioId = "";
    let latencySeconds = 0;
    let typedStory = "";
    let imageBuffer: Buffer | null = null;
    let mimeType = "image/jpeg";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      scenarioId = (formData.get("scenarioId") as string) || "ppdt-01";
      latencySeconds = parseInt((formData.get("latencySeconds") as string) || "0", 10) || 0;
      typedStory = (formData.get("typedStory") as string) || "";

      const file = formData.get("sheetFile") as File | null;
      if (file && file.size > 0) {
        const arrayBuf = await file.arrayBuffer();
        imageBuffer = Buffer.from(arrayBuf);
        mimeType = file.type || "image/jpeg";
      }
    } else {
      const json = await req.json();
      scenarioId = json.scenarioId || "ppdt-01";
      latencySeconds = Number(json.latencySeconds) || 0;
      typedStory = typeof json.typedStory === "string" ? json.typedStory : "";

      if (json.imageBase64 && typeof json.imageBase64 === "string") {
        const cleanBase64 = json.imageBase64.replace(/^data:[^;]+;base64,/, "");
        imageBuffer = Buffer.from(cleanBase64, "base64");
        mimeType = json.mimeType || "image/jpeg";
      }
    }

    if (!imageBuffer && !typedStory.trim()) {
      return NextResponse.json(
        { error: "Please upload your PPDT sheet photo or enter your story before evaluating." },
        { status: 400 }
      );
    }

    const scenario = getScenarioById(scenarioId) || getScenarioById("ppdt-01")!;

    // Clean and validate Gemini API Key
    const rawKey = process.env.GEMINI_PIQ_API_KEY || "";
    const apiKey = rawKey.replace(/^["']|["']$/g, "").trim();

    if (apiKey && (imageBuffer || typedStory.trim())) {
      try {
        const evaluation = await runGeminiEvaluation(
          apiKey,
          scenario,
          latencySeconds,
          imageBuffer,
          mimeType,
          typedStory
        );
        return NextResponse.json(normalizeEvaluationResult(evaluation, scenario, latencySeconds));
      } catch (geminiErr) {
        console.warn("Gemini PPDT evaluation fallback triggered:", geminiErr);
      }
    }

    // Fallback Psychological Assessment
    const fallbackReport = generateFallbackEvaluation(
      scenario,
      latencySeconds,
      typedStory,
      Boolean(imageBuffer)
    );
    return NextResponse.json(fallbackReport);
  } catch (error) {
    console.error("PPDT Evaluation route error:", error);
    return NextResponse.json(
      { error: "Failed to evaluate PPDT story" },
      { status: 500 }
    );
  }
}

/**
 * Strips optional markdown JSON fences and validates partial outputs from Gemini.
 */
function parseGeminiJsonResponse(rawText: string): Partial<PPDTEvaluationResult> {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  return JSON.parse(cleaned) as Partial<PPDTEvaluationResult>;
}

function normalizeEvaluationResult(
  raw: Partial<PPDTEvaluationResult>,
  scenario: PPDTScenario,
  latencySeconds: number
): PPDTEvaluationResult {
  const perceptionScore = Math.max(0, Math.min(10, Number(raw.perceptionScore) || 7.0));
  const themeScore = Math.max(0, Math.min(10, Number(raw.themeScore) || 7.0));
  const overallScore = Math.max(0, Math.min(100, Math.round(Number(raw.overallScore) || 70)));
  const isLate = latencySeconds > 30;

  const validVerdicts = ["SCREEN-IN", "BORDERLINE", "SCREEN-OUT"] as const;
  const recommendationVerdict = validVerdicts.includes(
    raw.recommendationVerdict as (typeof validVerdicts)[number]
  )
    ? (raw.recommendationVerdict as "SCREEN-IN" | "BORDERLINE" | "SCREEN-OUT")
    : overallScore >= 70
    ? "SCREEN-IN"
    : overallScore >= 50
    ? "BORDERLINE"
    : "SCREEN-OUT";

  return {
    perceptionScore,
    themeScore,
    overallScore,
    recommendationVerdict,
    verdictReasoning:
      raw.verdictReasoning ||
      "Evaluation completed against DIPR PPDT perceptual and planning criteria.",
    latencyPenalty: raw.latencyPenalty ?? isLate,
    latencySeconds,
    latencyMessage:
      raw.latencyMessage ||
      (isLate
        ? `Delayed Submission (${latencySeconds}s elapsed after buzzer). Work on completing writing strictly within the 4-minute ceiling.`
        : `Punctual Submission (${latencySeconds}s after buzzer).`),
    detectedPerspective: raw.detectedPerspective,
    narrativePhases: raw.narrativePhases,
    heroProfile: raw.heroProfile,
    redFlagsDetected: Array.isArray(raw.redFlagsDetected) ? raw.redFlagsDetected : [],
    transcription: raw.transcription,
    olqBreakdown: Array.isArray(raw.olqBreakdown) ? raw.olqBreakdown : [],
    strengths: Array.isArray(raw.strengths) ? raw.strengths : [],
    vulnerabilities: Array.isArray(raw.vulnerabilities) ? raw.vulnerabilities : [],
    assessorRewrite: raw.assessorRewrite,
    narrationGuidance: Array.isArray(raw.narrationGuidance) ? raw.narrationGuidance : [],
    suggestedStory: raw.suggestedStory || scenario.modelStory.fullStory,
  };
}

/**
 * Multimodal AI Psychological Evaluation using Gemini Vision with Cascading Model Fallback
 */
async function runGeminiEvaluation(
  apiKey: string,
  scenario: PPDTScenario,
  latencySeconds: number,
  imageBuffer: Buffer | null,
  mimeType: string,
  typedStory: string
): Promise<Partial<PPDTEvaluationResult>> {
  const parts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }> = [];

  if (imageBuffer) {
    try {
      const normalized = await sharp(imageBuffer)
        .rotate()
        .resize({ width: 1600, withoutEnlargement: true })
        .jpeg({ quality: 82 })
        .toBuffer();

      parts.push({
        inline_data: {
          mime_type: "image/jpeg",
          data: normalized.toString("base64"),
        },
      });
    } catch {
      parts.push({
        inline_data: {
          mime_type: mimeType,
          data: imageBuffer.toString("base64"),
        },
      });
    }
  }

  const perspectivesGuide = scenario.validPerspectives
    .map(
      (p, i) => `
PERSPECTIVE ${i + 1}: ${p.name}
- Core Theme: ${p.coreTheme}
- Visual Cues Justifying this POV: ${p.visualCuesUsed}
- Valid Character Roles: ${p.validRoles.join(", ")}
- Action Focus: ${p.actionFocus}
- Acceptable Variations: ${p.acceptableVariations.join("; ")}`
    )
    .join("\n");

  const prompt = `You are a Senior Armed Forces Selection Board Psychological Assessor (Psychologist) and DIPR PPDT Evaluator for SSB Astra.

TEST STIMULUS DATA:
- Slide Number: #${scenario.number} (${scenario.title})
- Category: ${scenario.category}
- Ambiguous Picture Details: "${scenario.description}"
- DIPR Ambiguity Level: ${scenario.diprAmbiguity}
- Expected Demographics: ${scenario.expectedCharacters.countRange}, typical age ${scenario.expectedCharacters.typicalAge}
- Plausible Themes: ${scenario.perceptualBoundaries.plausibleInterpretations.join("; ")}
- Severe Distortions / Traps: ${scenario.perceptualBoundaries.implausibleDistortions.join("; ")}
- Submission Latency after Buzzer: ${latencySeconds} seconds (SSB regulation pen-down ceiling: 30s)

MULTIPLE VALID PERSPECTIVES (POVs) FEED FOR THIS HAZY PICTURE:
${perspectivesGuide}

${typedStory ? `CANDIDATE STORY SUBMISSION:\n"""\n${typedStory}\n"""` : `The candidate uploaded their handwritten PPDT answer sheet image. Transcribe accurately from the handwritten image before evaluating.`}

OFFICIAL DIPR PSYCHOLOGICAL ASSESSMENT CRITERIA:
1. CHARACTER BOX & HERO IDENTIFICATION:
   - Identify characters in box (Age, Sex, Mood). Is the main Hero encircled?
   - Hero Age Proximity: Is the Hero roughly the candidate's peer group (20-25 yrs)?
   - Hero Mood: Must be Positive (+) or Neutral (0). Negative (-) indicates anxiety/pessimism.
2. MULTI-POV PERCEPTION & PLAUSIBILITY:
   - Identify the candidate's chosen POV from the ambiguous visual cues.
   - Reward creative, realistic interpretations. Do NOT penalize divergence from a single template!
3. TRIPARTITE NARRATIVE ARCHITECTURE (Past - Present - Future):
   - Past / Genesis (~20%): What led to the scene? Realistic antecedent vs sudden manufactured drama.
   - Present / Action (~60%): What did the Hero DO? Step-by-step organizational planning, arranging manpower & local materials, leading from the front.
   - Future / Resolution (~20%): Logical, positive, constructive outcome.
4. ANTIPATTERN & RED FLAG AUDIT:
   - Superman Syndrome: Hero single-handedly does everything without involving the group.
   - Passive Bystander: Hero merely watches, informs authorities/police, and walks away.
   - Morbid / Melodrama: Fatal accidents, cancer, death, suicide, sobbing.
   - Crammed / Coaching Book Mismatch: Story has zero connection to the image stimulus.
   - Wishful Thinking: Solved by luck/miracles without human effort.
5. SCREEN-IN RECOMMENDATION VERDICT:
   - "SCREEN-IN": (Score >= 70) Active officer potential, strong planning, positive outcome, no critical red flags.
   - "BORDERLINE": (Score 50-69) Some initiative but weak planning, minor passivity, or time penalty.
   - "SCREEN-OUT": (Score < 50) Passive hero, superman heroics, morbid themes, severe perceptual distortion.
6. 15 OLQ MAPPING & ASSESSOR REWRITE:
   - Map Factor I, II, III, IV citing specific evidence from the story.
   - Provide an "Assessor Rewrite": Transform the candidate's exact idea into a crisp, high-scoring 100-word model story.

OUTPUT FORMAT:
Respond with strictly valid JSON only:
{
  "perceptionScore": number,
  "themeScore": number,
  "overallScore": number,
  "recommendationVerdict": "SCREEN-IN" | "BORDERLINE" | "SCREEN-OUT",
  "verdictReasoning": string,
  "latencyPenalty": boolean,
  "latencySeconds": ${latencySeconds},
  "latencyMessage": string,
  "detectedPerspective": {
    "matchedPerspectiveName": string,
    "isPlausiblePOV": boolean,
    "justification": string,
    "detectedVisualCues": string[],
    "alternativePOVsCandidateCouldHaveChosen": string[]
  },
  "narrativePhases": {
    "pastGenesis": { "score": number, "textExtracted": string, "critique": string },
    "presentAction": { "score": number, "textExtracted": string, "critique": string },
    "futureOutcome": { "score": number, "textExtracted": string, "critique": string }
  },
  "heroProfile": {
    "name": string,
    "age": string,
    "sex": string,
    "mood": string,
    "isAgeAppropriate": boolean,
    "isMoodConstructive": boolean,
    "assessorNotes": string
  },
  "redFlagsDetected": [
    { "type": string, "severity": "Critical" | "Warning" | "Clean", "observation": string }
  ],
  "transcription": {
    "boxDetected": boolean,
    "charactersFound": number,
    "mainCharacterEncircled": boolean,
    "mainCharacterDetails": { "age": string, "sex": string, "mood": string },
    "actionLine": string,
    "storyText": string
  },
  "olqBreakdown": [
    { "factor": "Factor I" | "Factor II" | "Factor III" | "Factor IV", "olqName": string, "rating": "Outstanding" | "High" | "Above Average" | "Average" | "Vulnerable", "observation": string }
  ],
  "strengths": string[],
  "vulnerabilities": string[],
  "assessorRewrite": string,
  "narrationGuidance": string[],
  "suggestedStory": string
}`;

  parts.unshift({ text: prompt });

  const modelsToTry = [
    "gemini-3.5-flash-lite",
    "gemini-3.8-flash",
    "gemini-flash-latest",
  ];

  let lastError: Error | null = null;

  for (const model of modelsToTry) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts }],
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 0.2,
            },
          }),
        }
      );

      if (!response.ok) {
        const errorText = await response.text();
        console.warn(`Model ${model} returned ${response.status}: ${errorText.substring(0, 150)}`);
        continue;
      }

      const result = await response.json();
      const text = result?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) continue;

      return parseGeminiJsonResponse(text);
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
      console.warn(`Model ${model} invocation failed:`, lastError.message);
    }
  }

  throw lastError || new Error("All Gemini models failed for PPDT evaluation");
}

function parseTypedPayload(rawTypedStory: string) {
  const boxMatch = rawTypedStory.match(
    /\[BOX PERCEPTION:\s*Hero Age:\s*([^,]+),\s*Sex:\s*([^,]+),\s*Mood:\s*([^\]]+)\]/i
  );
  const actionMatch = rawTypedStory.match(/\[ACTION:\s*([^\]]*)\]/i);

  const bodyOnly = rawTypedStory
    .replace(/\[BOX PERCEPTION:[^\]]+\]\s*/i, "")
    .replace(/\[ACTION:[^\]]*\]\s*/i, "")
    .trim();

  return {
    heroAge: boxMatch?.[1]?.trim() || "23",
    heroSex: boxMatch?.[2]?.trim() || "Unspecified",
    heroMood: boxMatch?.[3]?.trim() || "Positive (+)",
    actionLine: actionMatch?.[1]?.trim() || "",
    storyBody: bodyOnly,
  };
}

/**
 * Fallback Psychological Assessment:
 * Never hallucinates scores/transcriptions for unreadable photo-only uploads if AI vision is down;
 * parses real candidate text & box inputs when typed story is supplied.
 */
function generateFallbackEvaluation(
  scenario: PPDTScenario,
  latencySeconds: number,
  rawTypedStory: string,
  hasImage: boolean
): PPDTEvaluationResult {
  const isLate = latencySeconds > 30;
  const parsed = parseTypedPayload(rawTypedStory);
  const text = parsed.storyBody;

  // Honest fallback when photo OCR could not run
  if (hasImage && !text) {
    return {
      perceptionScore: 0,
      themeScore: 0,
      overallScore: 0,
      recommendationVerdict: "BORDERLINE",
      verdictReasoning:
        "Handwritten sheet uploaded, but AI Vision OCR was unavailable (API quota, key, or network issue). Because offline heuristics cannot read handwriting from an image, no valid OLQ score was assigned.",
      latencyPenalty: isLate,
      latencySeconds,
      latencyMessage: isLate
        ? `Delayed Submission (${latencySeconds}s elapsed after buzzer).`
        : `Punctual Submission (${latencySeconds}s). Photo captured cleanly.`,
      detectedPerspective: {
        matchedPerspectiveName: "Pending Handwriting Transcription",
        isPlausiblePOV: true,
        justification:
          "Compare your handwritten sheet with the reference perspectives and DIPR model story below, or retry evaluation once AI Vision connectivity is restored.",
        detectedVisualCues: [scenario.description],
        alternativePOVsCandidateCouldHaveChosen: scenario.validPerspectives.map((p) => p.name),
      },
      transcription: {
        boxDetected: false,
        charactersFound: 0,
        mainCharacterEncircled: false,
        mainCharacterDetails: { age: "-", sex: "-", mood: "-" },
        actionLine: "Awaiting AI Vision OCR",
        storyText:
          "[AI Vision OCR Unavailable] Your uploaded sheet image could not be transcribed automatically right now. Switch to 'Type Story Online' if you want an immediate structural score without Vision OCR, or retry submission.",
      },
      olqBreakdown: [],
      strengths: [
        "Completed physical pen-and-paper PPDT drill under authentic 4-minute constraints.",
      ],
      vulnerabilities: [
        "Automated OCR evaluation could not connect to Gemini Vision; compare manually with the DIPR benchmark below.",
      ],
      narrationGuidance: [
        `0:00 - 0:10s: State perceived characters cleanly (${scenario.expectedCharacters.countRange}) and introduce your central character.`,
        "0:10 - 0:25s: Summarize the background context concisely in 1-2 sentences.",
        "0:25 - 0:50s: Deliver specific concrete actions executed by your hero and team.",
        "0:50 - 1:00s: Conclude with the measurable positive outcome.",
      ],
      suggestedStory: scenario.modelStory.fullStory,
    };
  }

  const wordCount = text ? text.split(/\s+/).length : 0;
  const lower = `${parsed.actionLine} ${text}`.toLowerCase();
  const hasActionVerbs =
    /mobiliz|organiz|arrang|form|lead|gather|coordinate|built|clear|construct|train|repair|implement|survey|conduct|plan|assign|brief|guide/i.test(
      lower
    );
  const hasPassiveWords =
    /called police|informed the officer|cried|wept|died|begged|waited for help|blamed/i.test(lower);
  const hasSupermanWords =
    /singlehandedly|beat up all|alone killed|miraculously|won the lottery|superhuman/i.test(lower);
  const hasMorbidWords = /suicide|cancer|murder|blood|death|funeral|killed/i.test(lower);

  let perceptionScore = 7.8;
  let themeScore = 7.5;

  if (wordCount < 50) {
    perceptionScore = 5.2;
    themeScore = 4.8;
  } else if (wordCount < 80) {
    perceptionScore = 6.8;
    themeScore = 6.5;
  } else if (wordCount > 160) {
    themeScore -= 0.8;
  }

  if (hasActionVerbs) themeScore += 1.0;
  if (parsed.actionLine.length >= 6) perceptionScore += 0.4;
  if (parsed.heroMood.includes("Negative")) perceptionScore -= 1.0;
  if (hasPassiveWords) themeScore -= 2.0;
  if (hasSupermanWords) themeScore -= 2.5;
  if (hasMorbidWords) themeScore -= 3.0;

  perceptionScore = Math.max(3.0, Math.min(9.5, Math.round(perceptionScore * 10) / 10));
  themeScore = Math.max(3.0, Math.min(9.5, Math.round(themeScore * 10) / 10));

  let overallScore = Math.round(perceptionScore * 4.5 + themeScore * 5.5 - (isLate ? 12 : 0));
  overallScore = Math.max(25, Math.min(95, overallScore));

  const verdict: "SCREEN-IN" | "BORDERLINE" | "SCREEN-OUT" =
    overallScore >= 70 ? "SCREEN-IN" : overallScore >= 50 ? "BORDERLINE" : "SCREEN-OUT";

  let matchedPOV = scenario.validPerspectives[0];
  for (const p of scenario.validPerspectives) {
    const kw = p.coreTheme
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 4);
    if (kw.some((w) => lower.includes(w))) {
      matchedPOV = p;
      break;
    }
  }

  const numericAge = parseInt(parsed.heroAge, 10);
  const isAgeOk = !Number.isNaN(numericAge) ? numericAge >= 17 && numericAge <= 35 : true;
  const isMoodConstructive = !parsed.heroMood.includes("Negative");

  const redFlags = [
    {
      type: "Superman Syndrome",
      severity: hasSupermanWords ? ("Critical" as const) : ("Clean" as const),
      observation: hasSupermanWords
        ? "Hero performs unrealistic solo heroics without involving peers or team coordination."
        : "Realistic delegation and teamwork orientation; no solo superman heroics flagged.",
    },
    {
      type: "Passive Bystander / Informer",
      severity: hasPassiveWords ? ("Critical" as const) : ("Clean" as const),
      observation: hasPassiveWords
        ? "Hero exhibits passive observer behavior instead of initiating practical on-ground steps."
        : "Proactive involvement: Central character engages in resolving the situation.",
    },
    {
      type: "Morbid / Fatalistic Tone",
      severity: hasMorbidWords ? ("Critical" as const) : ("Clean" as const),
      observation: hasMorbidWords
        ? "Depressive or fatalistic elements detected. Maintain constructive problem-solving focus."
        : "Constructive orientation maintained.",
    },
  ];

  const oneThird = Math.max(1, Math.floor(text.length * 0.22));
  const twoThird = Math.max(oneThird + 1, Math.floor(text.length * 0.78));

  return {
    perceptionScore,
    themeScore,
    overallScore,
    recommendationVerdict: verdict,
    verdictReasoning:
      verdict === "SCREEN-IN"
        ? `Strong structural response (Heuristic Mode). Demonstrated clear initiative, action-oriented framing (${matchedPOV.name}), and positive closure.`
        : verdict === "BORDERLINE"
        ? `Borderline structure. Core scenario is intelligible, but action planning steps, word count (${wordCount} words), or response latency need sharpening.`
        : `Screen-Out risk detected. Story lacks concrete action steps, has low length (${wordCount} words), or triggered red-flag patterns.`,
    latencyPenalty: isLate,
    latencySeconds,
    latencyMessage: isLate
      ? `Delayed Submission (${latencySeconds}s elapsed after buzzer). Work to complete writing within the strict 4-minute ceiling.`
      : `Punctual Submission (${latencySeconds}s). Submitted cleanly after pen-down.`,
    detectedPerspective: {
      matchedPerspectiveName: matchedPOV.name,
      isPlausiblePOV: true,
      justification: `Evaluated in offline heuristic mode. Compare your angle against this stimulus's cues: ${matchedPOV.visualCuesUsed}.`,
      detectedVisualCues: [matchedPOV.visualCuesUsed, `${scenario.expectedCharacters.countRange}`],
      alternativePOVsCandidateCouldHaveChosen: scenario.validPerspectives
        .filter((p) => p.id !== matchedPOV.id)
        .map((p) => p.name),
    },
    narrativePhases: {
      pastGenesis: {
        score: wordCount >= 70 ? 7.8 : 5.5,
        textExtracted: text.slice(0, oneThird),
        critique:
          wordCount >= 70
            ? "Establishes context cleanly without overly dramatic backstory."
            : "Briefly state what triggered the situation in 1-2 crisp sentences.",
      },
      presentAction: {
        score: hasActionVerbs ? 8.2 : 5.8,
        textExtracted: text.slice(oneThird, twoThird),
        critique: hasActionVerbs
          ? "Uses constructive action verbs and organizational coordination."
          : "Expand step-by-step on exactly how the hero organized people and local resources.",
      },
      futureOutcome: {
        score: wordCount >= 60 ? 7.8 : 5.5,
        textExtracted: text.slice(twoThird),
        critique: "Ensure the ending explicitly shows practical completion and community benefit.",
      },
    },
    heroProfile: {
      name: "Central Hero",
      age: parsed.heroAge,
      sex: parsed.heroSex,
      mood: parsed.heroMood,
      isAgeAppropriate: isAgeOk,
      isMoodConstructive,
      assessorNotes: isAgeOk
        ? `Hero age (${parsed.heroAge}) and mood (${parsed.heroMood}) fit typical candidate peer projection.`
        : `Hero age (${parsed.heroAge}) diverges from typical peer range; prefer a relatable peer character where the slide allows.`,
    },
    redFlagsDetected: redFlags,
    transcription: {
      boxDetected: true,
      charactersFound: scenario.number === 2 || scenario.number === 10 ? 1 : 2,
      mainCharacterEncircled: true,
      mainCharacterDetails: {
        age: parsed.heroAge,
        sex: parsed.heroSex,
        mood: parsed.heroMood,
      },
      actionLine: parsed.actionLine || matchedPOV.coreTheme,
      storyText: text,
    },
    olqBreakdown: [
      {
        factor: "Factor I",
        olqName: "Effective Intelligence & Organizing Ability",
        rating: hasActionVerbs ? "High" : "Average",
        observation: hasActionVerbs
          ? "Concrete organizational planning steps identified in story text."
          : "Need sharper planning steps detailing men, material, and method.",
      },
      {
        factor: "Factor II",
        olqName: "Initiative & Social Adaptability",
        rating: hasPassiveWords ? "Vulnerable" : "Above Average",
        observation: hasPassiveWords
          ? "Passive reliance on outside authorities detected."
          : "Proactive lead character framing.",
      },
    ],
    strengths: [
      `Completed ${wordCount}-word narrative covering ${parsed.actionLine || "selected theme"}.`,
      isMoodConstructive
        ? "Selected constructive central character mood."
        : "Focus on maintaining a constructive/steady character mood.",
    ],
    vulnerabilities: isLate
      ? [
          `Submission latency penalty (${latencySeconds}s post-buzzer): commit character box within the first minute.`,
        ]
      : wordCount < 75
      ? ["Story length is brief; target ~90-120 words with 60% dedicated to hero action steps."]
      : ["Keep ensuring ~60% of the story details concrete execution steps."],
    assessorRewrite: scenario.modelStory.fullStory,
    narrationGuidance: [
      `0:00 - 0:10s: State perceived characters (${scenario.expectedCharacters.countRange}) and introduce central character (${parsed.heroAge}, ${parsed.heroSex}, ${parsed.heroMood}).`,
      `0:10 - 0:25s: Summarize background premise concisely ('${parsed.actionLine || matchedPOV.coreTheme}').`,
      "0:25 - 0:50s: Detail hero's step-by-step actions systematically.",
      "0:50 - 1:00s: Conclude with the constructive outcome while maintaining eye contact across the candidate semi-circle.",
    ],
    suggestedStory: scenario.modelStory.fullStory,
  };
}
