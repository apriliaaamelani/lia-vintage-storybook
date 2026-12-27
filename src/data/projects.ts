/**
 * Projects. Leave a field as `null` (or an empty list) until you have the
 * real information — the site shows a "to be added" note instead of
 * inventing anything, and hides buttons that have no link.
 */
export const projectCategories = [
  "MLOps",
  "ETL",
  "Image Classification",
  "Recommendation System",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  contribution: string | null;
  thumbnailUrl: string | null;
  githubUrl: string | null;
  demoUrl: string | null;
  details: {
    overview: string;
    problem: string | null;
    objectives: string[];
    dataset: string | null;
    methodology: string | null;
    /** Steps of the workflow diagram, in order. */
    workflow: string[];
    results: string | null;
    screenshots: { url: string; caption: string }[];
  };
};

export const projects: Project[] = [
  {
    slug: "diabetes-prediction-mlops",
    title: "Diabetes Prediction MLOps",
    category: "MLOps",
    description:
      "A machine learning project focused on diabetes prediction, including data preprocessing, model experimentation, experiment tracking, and automated workflows.",
    technologies: ["Python", "Pandas", "Scikit-learn", "MLflow", "CI/CD", "Streamlit"],
    contribution: "Data preprocessing and CI/CD workflow.",
    thumbnailUrl: null,
    githubUrl: null,
    demoUrl: null,
    details: {
      overview:
        "A machine learning project focused on diabetes prediction, including data preprocessing, model experimentation, experiment tracking, and automated workflows.",
      problem: null,
      objectives: [],
      dataset: null,
      methodology:
        "Data is preprocessed, models are experimented with and tracked, and the workflow is automated with CI/CD.",
      workflow: [
        "Data preprocessing",
        "Model experimentation",
        "Experiment tracking",
        "Automated CI/CD workflow",
      ],
      results: null,
      screenshots: [],
    },
  },
  {
    slug: "fashion-ecommerce-etl",
    title: "Fashion E-Commerce ETL Data Pipeline",
    category: "ETL",
    description:
      "An automated ETL pipeline that extracts fashion product data, cleans and transforms the data, and loads structured outputs into CSV files and Google Sheets.",
    technologies: ["Python", "Web Scraping", "ETL", "Google Sheets", "Pytest"],
    contribution: null,
    thumbnailUrl: null,
    githubUrl: null,
    demoUrl: null,
    details: {
      overview:
        "An automated ETL pipeline that extracts fashion product data, cleans and transforms the data, and loads structured outputs into CSV files and Google Sheets.",
      problem: null,
      objectives: [],
      dataset: null,
      methodology:
        "Fashion product data is extracted by web scraping, cleaned and transformed, then loaded into CSV files and Google Sheets.",
      workflow: [
        "Extract fashion product data",
        "Clean & transform",
        "Load to CSV",
        "Load to Google Sheets",
      ],
      results: null,
      screenshots: [],
    },
  },
  {
    slug: "palm-oil-leaf-disease-detection",
    title: "Palm Oil Leaf Disease Detection",
    category: "Image Classification",
    description:
      "A deep learning image classification project for detecting diseases and abnormalities in oil palm leaves using MobileNetV2.",
    technologies: ["Python", "TensorFlow", "Keras", "MobileNetV2", "Flask", "Hugging Face"],
    contribution: "Model inference and deployment.",
    thumbnailUrl: null,
    githubUrl: null,
    demoUrl: null,
    details: {
      overview:
        "A deep learning image classification project for detecting diseases and abnormalities in oil palm leaves using MobileNetV2.",
      problem: null,
      objectives: [],
      dataset: null,
      methodology: "Oil palm leaf images are classified with a MobileNetV2 deep learning model.",
      workflow: ["Oil palm leaf image", "MobileNetV2 model", "Model inference", "Deployment"],
      results: null,
      screenshots: [],
    },
  },
  {
    slug: "spice-image-classification",
    title: "Spice Image Classification",
    category: "Image Classification",
    description:
      "An academic research project focused on classifying spice images using HOG and Color Histogram feature extraction, dimensionality reduction, and machine learning algorithms.",
    technologies: ["Python", "HOG", "Color Histogram", "PCA", "SVM", "KNN", "XGBoost"],
    contribution: null,
    thumbnailUrl: null,
    githubUrl: null,
    demoUrl: null,
    details: {
      overview:
        "An academic research project focused on classifying spice images using HOG and Color Histogram feature extraction, dimensionality reduction, and machine learning algorithms.",
      problem: null,
      objectives: [],
      dataset: null,
      methodology:
        "Features are extracted with HOG and Color Histogram, reduced with PCA, and classified with SVM, KNN, and XGBoost.",
      workflow: [
        "Spice images",
        "HOG + Color Histogram features",
        "PCA dimensionality reduction",
        "SVM / KNN / XGBoost",
      ],
      results: null,
      screenshots: [],
    },
  },
  {
    slug: "recommendation-system",
    title: "Recommendation System",
    category: "Recommendation System",
    description:
      "A recommendation system project designed to generate relevant recommendations based on data and user preferences.",
    technologies: [],
    contribution: null,
    thumbnailUrl: null,
    githubUrl: null,
    demoUrl: null,
    details: {
      overview:
        "A recommendation system project designed to generate relevant recommendations based on data and user preferences.",
      problem: null,
      objectives: [],
      dataset: null,
      methodology: null,
      workflow: [],
      results: null,
      screenshots: [],
    },
  },
];

export function isProjectCategory(value: unknown): value is ProjectCategory {
  return projectCategories.some((category) => category === value);
}

/** `undefined` (or an unknown category) means "All Projects". */
export function filterProjects(list: Project[], category: string | undefined): Project[] {
  if (!isProjectCategory(category)) return list;
  return list.filter((project) => project.category === category);
}
