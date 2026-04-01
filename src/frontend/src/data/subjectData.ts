export type Difficulty = "Easy" | "Medium" | "Hard";

export interface Question {
  text: string;
  options: string[];
  correctIndex: number;
}

export interface Subject {
  id: string;
  name: string;
  icon: string;
  grade9Progress: number;
  grade12Progress: number;
  grade9Difficulty: Difficulty;
  grade12Difficulty: Difficulty;
  questions: {
    grade9: Question[];
    grade12: Question[];
  };
}

export const subjects: Subject[] = [
  {
    id: "civic",
    name: "Civic Education",
    icon: "🏛️",
    grade9Progress: 72,
    grade12Progress: 58,
    grade9Difficulty: "Easy",
    grade12Difficulty: "Medium",
    questions: {
      grade9: [
        {
          text: "Which document outlines the fundamental rights of Zambian citizens?",
          options: [
            "The Land Act",
            "The Constitution of Zambia",
            "The Penal Code",
            "The Electoral Act",
          ],
          correctIndex: 1,
        },
        {
          text: "Who is the head of state in the Republic of Zambia?",
          options: [
            "The Chief Justice",
            "The Speaker of Parliament",
            "The President",
            "The Prime Minister",
          ],
          correctIndex: 2,
        },
        {
          text: "What does democracy primarily mean?",
          options: [
            "Rule by the military",
            "Rule by the church",
            "Rule by the people",
            "Rule by the wealthy",
          ],
          correctIndex: 2,
        },
        {
          text: "At what age can a Zambian citizen vote in national elections?",
          options: ["16", "21", "18", "25"],
          correctIndex: 2,
        },
      ],
      grade12: [
        {
          text: "Which article of the Zambian Constitution guarantees freedom of expression?",
          options: ["Article 15", "Article 20", "Article 11", "Article 25"],
          correctIndex: 1,
        },
        {
          text: "What is the role of the Electoral Commission of Zambia (ECZ)?",
          options: [
            "To enforce tax laws",
            "To manage and conduct public elections",
            "To approve national budgets",
            "To appoint cabinet ministers",
          ],
          correctIndex: 1,
        },
        {
          text: "Which branch of government is responsible for making laws in Zambia?",
          options: ["Judiciary", "Executive", "Legislature", "Civil Service"],
          correctIndex: 2,
        },
        {
          text: "Separation of powers in Zambia primarily refers to:",
          options: [
            "Dividing land among citizens",
            "Distributing government functions among three independent branches",
            "Separating local from national government",
            "Splitting political parties",
          ],
          correctIndex: 1,
        },
      ],
    },
  },
  {
    id: "biology",
    name: "Biology",
    icon: "🔬",
    grade9Progress: 65,
    grade12Progress: 44,
    grade9Difficulty: "Medium",
    grade12Difficulty: "Hard",
    questions: {
      grade9: [
        {
          text: "What is the basic unit of life?",
          options: ["Tissue", "Organ", "Cell", "Organism"],
          correctIndex: 2,
        },
        {
          text: "Which organelle is known as the powerhouse of the cell?",
          options: ["Nucleus", "Mitochondria", "Ribosome", "Chloroplast"],
          correctIndex: 1,
        },
        {
          text: "What gas do plants release during photosynthesis?",
          options: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
          correctIndex: 2,
        },
        {
          text: "Which blood cells fight infection in the human body?",
          options: [
            "Red blood cells",
            "Platelets",
            "White blood cells",
            "Plasma cells",
          ],
          correctIndex: 2,
        },
      ],
      grade12: [
        {
          text: "During meiosis, how many divisions occur?",
          options: ["One", "Two", "Three", "Four"],
          correctIndex: 1,
        },
        {
          text: "Which enzyme is responsible for unwinding the DNA double helix during replication?",
          options: ["DNA polymerase", "Ligase", "Helicase", "Primase"],
          correctIndex: 2,
        },
        {
          text: "What is the process by which organisms maintain a stable internal environment?",
          options: ["Osmosis", "Homeostasis", "Diffusion", "Active transport"],
          correctIndex: 1,
        },
        {
          text: "Which hormone regulates blood glucose levels in humans?",
          options: ["Adrenaline", "Thyroxine", "Insulin", "Oestrogen"],
          correctIndex: 2,
        },
      ],
    },
  },
  {
    id: "science",
    name: "Science",
    icon: "⚗️",
    grade9Progress: 80,
    grade12Progress: 62,
    grade9Difficulty: "Easy",
    grade12Difficulty: "Medium",
    questions: {
      grade9: [
        {
          text: "What are the three states of matter?",
          options: [
            "Hot, cold, warm",
            "Solid, liquid, gas",
            "Fire, water, earth",
            "Iron, water, air",
          ],
          correctIndex: 1,
        },
        {
          text: "What is the unit used to measure electric current?",
          options: ["Volt", "Watt", "Ampere", "Ohm"],
          correctIndex: 2,
        },
        {
          text: "Which planet is closest to the Sun?",
          options: ["Venus", "Earth", "Mercury", "Mars"],
          correctIndex: 2,
        },
        {
          text: "What type of energy is stored in food?",
          options: [
            "Kinetic energy",
            "Chemical energy",
            "Nuclear energy",
            "Thermal energy",
          ],
          correctIndex: 1,
        },
      ],
      grade12: [
        {
          text: "What is Newton's Second Law of Motion?",
          options: [
            "Every action has an equal and opposite reaction",
            "An object at rest stays at rest",
            "Force equals mass times acceleration (F = ma)",
            "Energy cannot be created or destroyed",
          ],
          correctIndex: 2,
        },
        {
          text: "What is the atomic number of Carbon?",
          options: ["4", "6", "8", "12"],
          correctIndex: 1,
        },
        {
          text: "Which type of wave does NOT require a medium to travel?",
          options: [
            "Sound waves",
            "Water waves",
            "Electromagnetic waves",
            "Seismic waves",
          ],
          correctIndex: 2,
        },
        {
          text: "What is the law of conservation of energy?",
          options: [
            "Energy can be created from nothing",
            "Energy can be destroyed in nuclear reactions",
            "Total energy in an isolated system remains constant",
            "Energy always increases over time",
          ],
          correctIndex: 2,
        },
      ],
    },
  },
  {
    id: "mathematics",
    name: "Mathematics",
    icon: "📐",
    grade9Progress: 55,
    grade12Progress: 38,
    grade9Difficulty: "Medium",
    grade12Difficulty: "Hard",
    questions: {
      grade9: [
        {
          text: "Solve for x: 3x + 7 = 22",
          options: ["x = 4", "x = 5", "x = 6", "x = 7"],
          correctIndex: 1,
        },
        {
          text: "What is the area of a rectangle with length 8cm and width 5cm?",
          options: ["26cm²", "40cm²", "13cm²", "45cm²"],
          correctIndex: 1,
        },
        {
          text: "What is 15% of 200?",
          options: ["20", "25", "30", "35"],
          correctIndex: 2,
        },
        {
          text: "What is the value of π (pi) to 2 decimal places?",
          options: ["3.12", "3.41", "3.14", "3.16"],
          correctIndex: 2,
        },
      ],
      grade12: [
        {
          text: "What is the derivative of f(x) = x³ + 2x²?",
          options: ["3x² + 4x", "3x + 4", "x² + 2x", "3x² + 2"],
          correctIndex: 0,
        },
        {
          text: "If log₁₀(x) = 2, what is x?",
          options: ["20", "100", "200", "10"],
          correctIndex: 1,
        },
        {
          text: "What is the sum of interior angles of a hexagon?",
          options: ["540°", "720°", "900°", "360°"],
          correctIndex: 1,
        },
        {
          text: "Solve: 2x² - 5x + 3 = 0 (find x)",
          options: [
            "x = 1.5 or x = 1",
            "x = 3 or x = 0.5",
            "x = 2 or x = 3",
            "x = 1 or x = 2",
          ],
          correctIndex: 0,
        },
      ],
    },
  },
  {
    id: "history",
    name: "History",
    icon: "📜",
    grade9Progress: 88,
    grade12Progress: 71,
    grade9Difficulty: "Easy",
    grade12Difficulty: "Medium",
    questions: {
      grade9: [
        {
          text: "In what year did Zambia gain independence?",
          options: ["1960", "1963", "1964", "1966"],
          correctIndex: 2,
        },
        {
          text: "Who was Zambia's first President?",
          options: [
            "Frederick Chiluba",
            "Kenneth Kaunda",
            "Rupiah Banda",
            "Michael Sata",
          ],
          correctIndex: 1,
        },
        {
          text: "What was Zambia called before independence?",
          options: [
            "Rhodesia",
            "Northern Rhodesia",
            "Southern Rhodesia",
            "Nyasaland",
          ],
          correctIndex: 1,
        },
        {
          text: "Which European country colonized Zambia?",
          options: ["France", "Germany", "Portugal", "Britain"],
          correctIndex: 3,
        },
      ],
      grade12: [
        {
          text: "What was the primary economic motivation for British colonization of Northern Rhodesia?",
          options: [
            "Agricultural land",
            "Access to the sea",
            "Copper and mineral resources",
            "Slave trade",
          ],
          correctIndex: 2,
        },
        {
          text: "The Federation of Rhodesia and Nyasaland was dissolved in which year?",
          options: ["1960", "1963", "1964", "1965"],
          correctIndex: 1,
        },
        {
          text: "What was UNIP (United National Independence Party) primarily known for?",
          options: [
            "Promoting colonial rule",
            "Leading Zambia's independence movement",
            "Establishing trade unions",
            "Opposing Kenneth Kaunda",
          ],
          correctIndex: 1,
        },
        {
          text: "What economic system did Zambia adopt under Kenneth Kaunda?",
          options: ["Capitalism", "Feudalism", "Humanism", "Communism"],
          correctIndex: 2,
        },
      ],
    },
  },
];
