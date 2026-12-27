/** Confirmed skills only — no levels or percentages. */
export type SkillCategory = { title: string; note: string; skills: string[] };

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    note: "the basics",
    skills: ["Python", "SQL", "C++", "HTML", "CSS"],
  },
  {
    title: "Data Science",
    note: "finding the story",
    skills: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Feature Engineering",
    ],
  },
  {
    title: "Machine Learning",
    note: "teaching models",
    skills: [
      "TensorFlow",
      "Keras",
      "Model Training",
      "Model Evaluation",
      "Image Classification",
      "Recommendation Systems",
    ],
  },
  {
    title: "MLOps",
    note: "from notebook to production",
    skills: ["MLflow", "CI/CD", "Model Deployment", "Docker", "GitHub Actions"],
  },
  {
    title: "Data Engineering",
    note: "moving data well",
    skills: [
      "ETL Pipeline",
      "Web Scraping",
      "Data Transformation",
      "Google Sheets Integration",
      "Automated Data Pipelines",
    ],
  },
  {
    title: "Tools",
    note: "my everyday desk",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Google Colab",
      "Streamlit",
      "Microsoft Excel",
      "Hugging Face",
    ],
  },
];
