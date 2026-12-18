export interface ColabSku {
  slug: string;
  sku_type: "drop" | "case_pack" | "weekly_pass" | "live_sprint";
  subject_code: string;
  title: string;
  subtitle: string;
  price_inr: number;
  price_label: string;
  duration_hours: number;
  min_pool_seats: number;
  prompt: string;
  marks: number;
}

export const COLAB_SKUS: ColabSku[] = [
  {
    slug: "math-041-quadratic-drop",
    sku_type: "drop",
    subject_code: "041",
    title: "Quadratic Equations Drop",
    subtitle: "45m lab · discriminant, k-constraints & sign_error catch",
    price_inr: 99,
    price_label: "₹99",
    duration_hours: 72,
    min_pool_seats: 0,
    prompt:
      "Find the values of k for which the quadratic equation 2x² + kx + 3 = 0 has two equal real roots.",
    marks: 3,
  },
  {
    slug: "sci-086-optics-case-pack",
    sku_type: "case_pack",
    subject_code: "086",
    title: "Light & Electricity Case Pack",
    subtitle: "5 competency/case drills · mirror sign convention & circuit rubrics",
    price_inr: 349,
    price_label: "₹349",
    duration_hours: 336,
    min_pool_seats: 0,
    prompt:
      "An object 4 cm high is placed at 25 cm in front of a concave mirror of focal length 15 cm. Find the image distance v and height.",
    marks: 4,
  },
  {
    slug: "sst-087-eco-history-drop",
    sku_type: "drop",
    subject_code: "087",
    title: "Money & Credit + Nationalism Drop",
    subtitle: "45m source-based sprint · debt-trap & 4M board framing",
    price_inr: 99,
    price_label: "₹99",
    duration_hours: 72,
    min_pool_seats: 0,
    prompt:
      "Explain why cheap and affordable credit is crucial for the country's development with two formal-sector examples.",
    marks: 3,
  },
  {
    slug: "eng-184-writing-grammar-pass",
    sku_type: "weekly_pass",
    subject_code: "184",
    title: "English Writing & Grammar Pass",
    subtitle: "7-day rescue · analytical paragraph, formal letter & editing traps",
    price_inr: 249,
    price_label: "₹249/wk",
    duration_hours: 168,
    min_pool_seats: 0,
    prompt:
      "Draft an analytical paragraph (100–120 words) comparing solar vs. coal energy adoption from the given bar chart.",
    marks: 5,
  },
  {
    slug: "tam-006-ilakkanam-drop",
    sku_type: "drop",
    subject_code: "006",
    title: "Tamil Ilakkanam & Letter Drop",
    subtitle: "45m drill · sandhi rules, format & poetry appreciation",
    price_inr: 99,
    price_label: "₹99",
    duration_hours: 72,
    min_pool_seats: 0,
    prompt:
      "பகுபத உறுப்பிலக்கணம் தருக: 'வந்தான்' — இச்சொல்லின் பகுதி, இடைநிலை, விகுதி எழுதுக.",
    marks: 2,
  },
  {
    slug: "it-402-sql-calc-sprint",
    sku_type: "live_sprint",
    subject_code: "402",
    title: "IT 402 SQL & Calc Live Sprint",
    subtitle: "60m pooled crash room · Base queries, keys & Calc formulas (10 seats)",
    price_inr: 149,
    price_label: "₹149",
    duration_hours: 24,
    min_pool_seats: 10,
    prompt:
      "Write an SQL query to display StudentName and Marks from table STUDENTS where Marks >= 75 ordered by Marks DESC.",
    marks: 3,
  },
];
