export interface PiqAssessment {
  piq_score: number;
  overall_verdict: string;
  score_breakdown: {
    academics: { score: number; max: number; assessment: string };
    sports_and_ncc: { score: number; max: number; assessment: string };
    leadership_and_responsibility: { score: number; max: number; assessment: string };
    hobbies_and_depth: { score: number; max: number; assessment: string };
  };
  key_strengths: string[];
  vulnerabilities_and_red_flags: string[];
  io_probable_questions: string[];
  recommendations_for_improvement: string[];
}

export interface FamilyMember {
  relation: string;
  education: string;
  occupation: string;
  monthly_income: string;
}

export interface EducationRecord {
  qualification: string;
  institution: string;
  board_university: string;
  year: string;
  div_marks_pct: string;
  medium: string;
  boarder_dayscholar: string;
  achievement: string;
}

export interface SportRecord {
  sport: string;
  duration: string;
  represented_level: string;
  achievement: string;
}

export interface SsbAttempt {
  entry: string;
  board_place: string;
  date: string;
  chest_batch_no: string;
  result: string;
}

export interface PiqFormData {
  // Identity & Demographics (Items 1, 2, 3, 5)
  full_name: string;
  father_name: string;
  gender: "male" | "female" | "";
  dob: string;
  target_entry: string;
  religion: string;
  mother_tongue: string;
  category: string;
  marital_status: string;

  // Residential History (Item 4)
  max_residence_place: string;
  max_residence_district: string;
  max_residence_state: string;
  max_residence_population: string;

  present_residence_place: string;
  present_residence_district: string;
  present_residence_state: string;
  present_residence_population: string;

  perm_residence_place: string;
  perm_residence_district: string;
  perm_residence_state: string;
  perm_residence_population: string;
  perm_residence_district_hq: boolean;

  // Family Record (Item 6)
  parents_alive: boolean;
  father_mother_death_age: string;
  family_members: FamilyMember[];

  // Educational Record (Item 7)
  education_records: EducationRecord[];

  // Physical & Occupation (Items 8, 9)
  height_m: string;
  weight_kg: string;
  present_occupation: string;
  monthly_income: string;

  // NCC & Sports (Items 10, 11)
  has_ncc: boolean;
  ncc_wing: string;
  ncc_division: string;
  ncc_certificate: string;
  ncc_duration: string;
  sports_records: SportRecord[];

  // Hobbies, Extra-curriculars & Responsibilities (Items 12, 13)
  hobbies: string;
  extra_curricular: string;
  responsibilities_held: string;

  // Commission & Previous SSB Attempts (Item 14)
  nature_of_commission: string;
  service_preference: string;
  total_chances_availed: string;
  ssb_attempts: SsbAttempt[];
}

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  dob?: string;
  gender?: string | null;
  target_entry?: string;
  profile_completion_pct: number;
  last_piq_uploaded_at?: string;
  piq_data?: Partial<PiqFormData> | string | null;
  piq_assessment?: PiqAssessment | string | null;
}

export const DEFAULT_EDUCATION_RECORDS: EducationRecord[] = [
  {
    qualification: "Matriculation / 10th",
    institution: "",
    board_university: "",
    year: "",
    div_marks_pct: "",
    medium: "English",
    boarder_dayscholar: "Day Scholar",
    achievement: "",
  },
  {
    qualification: "10+2 / Intermediate / 12th",
    institution: "",
    board_university: "",
    year: "",
    div_marks_pct: "",
    medium: "English",
    boarder_dayscholar: "Day Scholar",
    achievement: "",
  },
  {
    qualification: "Graduation (B.Tech / B.Sc / B.Com / B.A / etc.)",
    institution: "",
    board_university: "",
    year: "",
    div_marks_pct: "",
    medium: "English",
    boarder_dayscholar: "Day Scholar",
    achievement: "",
  },
];

export const INITIAL_PIQ_DATA: PiqFormData = {
  full_name: "",
  father_name: "",
  gender: "",
  dob: "",
  target_entry: "CDS",
  religion: "Hindu",
  mother_tongue: "Hindi",
  category: "General",
  marital_status: "Single",

  max_residence_place: "",
  max_residence_district: "",
  max_residence_state: "",
  max_residence_population: "",

  present_residence_place: "",
  present_residence_district: "",
  present_residence_state: "",
  present_residence_population: "",

  perm_residence_place: "",
  perm_residence_district: "",
  perm_residence_state: "",
  perm_residence_population: "",
  perm_residence_district_hq: true,

  parents_alive: true,
  father_mother_death_age: "",
  family_members: [],

  education_records: DEFAULT_EDUCATION_RECORDS,

  height_m: "",
  weight_kg: "",
  present_occupation: "",
  monthly_income: "",

  has_ncc: false,
  ncc_wing: "",
  ncc_division: "",
  ncc_certificate: "",
  ncc_duration: "",
  sports_records: [],

  hobbies: "",
  extra_curricular: "",
  responsibilities_held: "",

  nature_of_commission: "Permanent Commission (PC)",
  service_preference: "1. Army  2. Air Force  3. Navy",
  total_chances_availed: "0",
  ssb_attempts: [],
};

export function normalizeDobForInput(dobStr?: string): string {
  if (!dobStr) return "";
  const trimmed = dobStr.trim();
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  const dmyMatch = trimmed.match(/^(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{4})$/);
  if (dmyMatch) {
    const day = dmyMatch[1].padStart(2, "0");
    const month = dmyMatch[2].padStart(2, "0");
    const year = dmyMatch[3];
    return `${year}-${month}-${day}`;
  }
  const ymdMatch = trimmed.match(/^(\d{4})[\/\-\.](\d{1,2})[\/\-\.](\d{1,2})$/);
  if (ymdMatch) {
    const year = ymdMatch[1];
    const month = ymdMatch[2].padStart(2, "0");
    const day = ymdMatch[3].padStart(2, "0");
    return `${year}-${month}-${day}`;
  }
  return "";
}
