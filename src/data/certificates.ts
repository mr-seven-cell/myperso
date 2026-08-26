export type Certificate = {
  name: string;
  summary: string;
  grades?: { subject: string; grade: string }[];
  note?: string;
};

export const certificates: Certificate[] = [
  {
    name: "First School Leaving Certificate",
    summary:
      "Successfully completed primary education and obtained the First School Leaving Certificate.",
  },
  {
    name: "Ordinary Level Certificate",
    summary: "Passed 10 papers.",
    grades: [
      { subject: "English", grade: "B" },
      { subject: "French", grade: "C" },
      { subject: "Mathematics", grade: "A" },
      { subject: "Economics", grade: "A" },
      { subject: "Chemistry", grade: "A" },
      { subject: "Physics", grade: "A" },
      { subject: "Geography", grade: "C" },
      { subject: "Biology", grade: "B" },
      { subject: "Human Biology", grade: "B" },
      { subject: "[10th subject]", grade: "" },
    ],
    note: "Replace [10th subject] with the final paper.",
  },
  {
    name: "Advanced Level Certificate",
    summary: "Passed 5 papers.",
    grades: [
      { subject: "Mathematics", grade: "C" },
      { subject: "Chemistry", grade: "B" },
      { subject: "Biology", grade: "C" },
      { subject: "ICT", grade: "C" },
      { subject: "Physics", grade: "D" },
    ],
  },
];
