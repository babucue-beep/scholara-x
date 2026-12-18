import type { Module, SubjectCode } from "@scholara-x/schemas";

function makeChapter(
  id: string,
  subject: SubjectCode,
  chapterNumber: number,
  title: string,
  lessonTitle: string,
  prompt: string,
  options: string[],
  correctAnswer: string
): Module {
  return {
    id,
    subject,
    chapterNumber,
    title,
    batchYear: "2026-27",
    widgetId:
      subject === "SCI_086" ? "ray-optics-bench" : "quadratic-parabola-explorer",
    masteryThreshold: 0.75,
    lessons: [
      {
        id: `${id}-l1`,
        title: lessonTitle,
        durationMinutes: 25,
      },
    ],
    questions: [
      {
        id: `${id}-q1`,
        type: "mcq",
        prompt,
        options,
        correctAnswer,
        misconceptionTag: "concept_gap",
      },
    ],
  };
}

export const NCERT_EXTRA_MODULES: Record<string, Module> = {
  // --- Maths (041) ---
  "math-ch01-real-numbers": makeChapter(
    "math-ch01-real-numbers",
    "MATH_041",
    1,
    "Real Numbers",
    "Fundamental Theorem of Arithmetic & Irrationality",
    "If HCF(a, b) = 12 and a × b = 1800, what is LCM(a, b)?",
    ["150", "120", "180", "200"],
    "150"
  ),
  "math-ch02-polynomials": makeChapter(
    "math-ch02-polynomials",
    "MATH_041",
    2,
    "Polynomials",
    "Zeroes of a Polynomial & Coefficient Relations",
    "Sum of zeroes of 2x² − 8x + 6 is:",
    ["4", "−4", "3", "−3"],
    "4"
  ),
  "math-ch05-arithmetic-progressions": makeChapter(
    "math-ch05-arithmetic-progressions",
    "MATH_041",
    5,
    "Arithmetic Progressions",
    "nth Term & Sum of n Terms",
    "Find the 10th term of the AP: 2, 7, 12, ...",
    ["47", "42", "52", "45"],
    "47"
  ),
  "math-ch06-triangles": makeChapter(
    "math-ch06-triangles",
    "MATH_041",
    6,
    "Triangles",
    "Basic Proportionality Theorem (Thales) & Similarity",
    "If ΔABC ~ ΔDEF and AB/DE = 2/3, then area(ΔABC)/area(ΔDEF) is:",
    ["4/9", "2/3", "8/27", "9/4"],
    "4/9"
  ),
  "math-ch07-coordinate-geometry": makeChapter(
    "math-ch07-coordinate-geometry",
    "MATH_041",
    7,
    "Coordinate Geometry",
    "Distance Formula & Section Formula",
    "Distance of point P(3, 4) from the origin is:",
    ["5", "7", "1", "25"],
    "5"
  ),
  "math-ch09-applications-of-trig": makeChapter(
    "math-ch09-applications-of-trig",
    "MATH_041",
    9,
    "Some Applications of Trigonometry",
    "Heights and Distances (Angle of Elevation/Depression)",
    "If a pole 6 m high casts a shadow 2√3 m long, the Sun's elevation is:",
    ["60°", "30°", "45°", "90°"],
    "60°"
  ),
  "math-ch10-circles": makeChapter(
    "math-ch10-circles",
    "MATH_041",
    10,
    "Circles",
    "Tangent to a Circle & Lengths of Tangents",
    "How many tangents can a circle have from an external point?",
    ["2", "1", "0", "Infinite"],
    "2"
  ),
  "math-ch11-areas-related-to-circles": makeChapter(
    "math-ch11-areas-related-to-circles",
    "MATH_041",
    11,
    "Areas Related to Circles",
    "Area of Sector and Segment",
    "Area of a quadrant of a circle of radius r is:",
    ["πr²/4", "πr²/2", "2πr", "πr²"],
    "πr²/4"
  ),
  "math-ch12-surface-areas-volumes": makeChapter(
    "math-ch12-surface-areas-volumes",
    "MATH_041",
    12,
    "Surface Areas and Volumes",
    "Combinations of Solids",
    "Volume of a hemisphere of radius r is:",
    ["(2/3)πr³", "(4/3)πr³", "2πr²", "3πr²"],
    "(2/3)πr³"
  ),
  "math-ch13-statistics": makeChapter(
    "math-ch13-statistics",
    "MATH_041",
    13,
    "Statistics",
    "Mean, Median & Mode of Grouped Data",
    "Empirical relationship between Mean, Median, Mode is:",
    [
      "Mode = 3 Median − 2 Mean",
      "Mode = 2 Median − 3 Mean",
      "Mean = 3 Median − 2 Mode",
      "Median = 3 Mode − 2 Mean",
    ],
    "Mode = 3 Median − 2 Mean"
  ),
  "math-ch14-probability": makeChapter(
    "math-ch14-probability",
    "MATH_041",
    14,
    "Probability",
    "Theoretical Probability",
    "If P(E) = 0.05, what is the probability of 'not E'?",
    ["0.95", "0.05", "0.50", "1.05"],
    "0.95"
  ),

  // --- Science (086) ---
  "sci-ch02-acids-bases-salts": makeChapter(
    "sci-ch02-acids-bases-salts",
    "SCI_086",
    2,
    "Acids, Bases and Salts",
    "pH Scale & Common Salts",
    "A solution turns red litmus blue; its pH is likely to be:",
    ["10", "1", "4", "5"],
    "10"
  ),
  "sci-ch03-metals-nonmetals": makeChapter(
    "sci-ch03-metals-nonmetals",
    "SCI_086",
    3,
    "Metals and Non-metals",
    "Reactivity Series & Metallurgy",
    "Which metal is liquid at room temperature?",
    ["Mercury", "Sodium", "Iron", "Copper"],
    "Mercury"
  ),
  "sci-ch04-carbon-compounds": makeChapter(
    "sci-ch04-carbon-compounds",
    "SCI_086",
    4,
    "Carbon and its Compounds",
    "Covalent Bonding & Functional Groups",
    "Ethanol reacts with sodium to evolve which gas?",
    ["Hydrogen", "Oxygen", "Carbon dioxide", "Nitrogen"],
    "Hydrogen"
  ),
  "sci-ch05-life-processes": makeChapter(
    "sci-ch05-life-processes",
    "SCI_086",
    5,
    "Life Processes",
    "Nutrition, Respiration, Transportation & Excretion",
    "The kidneys in human beings are a part of the system for:",
    ["Excretion", "Nutrition", "Respiration", "Transportation"],
    "Excretion"
  ),
  "sci-ch06-control-coordination": makeChapter(
    "sci-ch06-control-coordination",
    "SCI_086",
    6,
    "Control and Coordination",
    "Nervous System & Plant Hormones",
    "Which plant hormone promotes cell division?",
    ["Cytokinin", "Abscisic acid", "Auxin", "Gibberellin"],
    "Cytokinin"
  ),
  "sci-ch07-reproduction": makeChapter(
    "sci-ch07-reproduction",
    "SCI_086",
    7,
    "How do Organisms Reproduce?",
    "Asexual & Sexual Reproduction",
    "Asexual reproduction takes place through budding in:",
    ["Yeast", "Amoeba", "Plasmodium", "Leishmania"],
    "Yeast"
  ),
  "sci-ch08-heredity": makeChapter(
    "sci-ch08-heredity",
    "SCI_086",
    8,
    "Heredity",
    "Mendel's Laws & Sex Determination",
    "In humans, sex of the child is determined by:",
    ["Father's chromosome", "Mother's chromosome", "Both equally", "Environment"],
    "Father's chromosome"
  ),
  "sci-ch10-human-eye": makeChapter(
    "sci-ch10-human-eye",
    "SCI_086",
    10,
    "The Human Eye and the Colourful World",
    "Defects of Vision & Atmospheric Refraction",
    "Myopia (near-sightedness) is corrected using a:",
    ["Concave lens", "Convex lens", "Cylindrical lens", "Bifocal lens"],
    "Concave lens"
  ),
  "sci-ch11-electricity": makeChapter(
    "sci-ch11-electricity",
    "SCI_086",
    11,
    "Electricity",
    "Ohm's Law, Resistance & Electric Power",
    "SI unit of electric power is:",
    ["Watt", "Joule", "Volt", "Ampere"],
    "Watt"
  ),
  "sci-ch12-magnetic-effects": makeChapter(
    "sci-ch12-magnetic-effects",
    "SCI_086",
    12,
    "Magnetic Effects of Electric Current",
    "Fleming's Left-Hand Rule & Domestic Circuits",
    "The device used for producing electric current is called a:",
    ["Generator", "Galvanometer", "Ammeter", "Motor"],
    "Generator"
  ),
  "sci-ch13-our-environment": makeChapter(
    "sci-ch13-our-environment",
    "SCI_086",
    13,
    "Our Environment",
    "Food Chains, Trophic Levels & Ozone",
    "In a food chain, how much energy is transferred to the next trophic level?",
    ["10%", "50%", "90%", "1%"],
    "10%"
  ),

  // --- IT (LANG_IT) ---
  "it-ch02-electronic-spreadsheet": makeChapter(
    "it-ch02-electronic-spreadsheet",
    "LANG_IT",
    2,
    "Electronic Spreadsheet (Advanced)",
    "Consolidation, Subtotals, Goal Seek & Macros",
    "Which tool finds the input value needed to achieve a desired formula result?",
    ["Goal Seek", "Subtotal", "Filter", "Pivot Table"],
    "Goal Seek"
  ),
  "it-ch03-database-management": makeChapter(
    "it-ch03-database-management",
    "LANG_IT",
    3,
    "Database Management System",
    "RDBMS, Primary Key, SQL & Forms",
    "A field that uniquely identifies each record in a table is called:",
    ["Primary Key", "Foreign Key", "Composite Key", "Candidate Key"],
    "Primary Key"
  ),
};
