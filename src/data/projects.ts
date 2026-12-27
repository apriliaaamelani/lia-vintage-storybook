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
  /** The repository the "GitHub" button on the card opens. */
  githubUrl: string | null;
  /** Repository buttons in the detail view. Use two entries with their own labels for a multi-repo project. */
  repositories: { label: string; url: string }[];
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
      "End-to-end MLOps architecture for diabetes risk prediction, integrating automated data preprocessing pipelines, MLflow & DagsHub experiment tracking, GitHub Actions CI/CD, Docker containerization, and real-time Grafana monitoring.",
    technologies: [
      "Python",
      "Scikit-learn",
      "MLflow",
      "DagsHub",
      "GitHub Actions",
      "Docker",
      "Grafana",
    ],
    contribution: "Data preprocessing and CI/CD workflow.",
    thumbnailUrl: null,
    githubUrl: "https://github.com/apriliaaamelani/diabetes-mlops-data-pipeline",
    repositories: [
      {
        label: "Data Pipeline & CI",
        url: "https://github.com/apriliaaamelani/diabetes-mlops-data-pipeline",
      },
      {
        label: "Training, Tracking & Observability",
        url: "https://github.com/apriliaaamelani/diabetes-mlops-training-observability",
      },
    ],
    demoUrl: null,
    details: {
      overview:
        "A two-repository architecture: the first repository automates data validation and preprocessing, and the second handles model training with MLflow & DagsHub experiment tracking. The two are connected through CI/CD automation with GitHub Actions, Dockerized deployment, and Grafana system monitoring.",
      problem: null,
      objectives: [],
      dataset: null,
      methodology:
        "Data is validated and preprocessed automatically, experiments are tracked with MLflow & DagsHub, GitHub Actions automates the CI/CD workflow, the model is deployed in Docker, and the system is monitored with Grafana.",
      workflow: [
        "Automated data validation & preprocessing",
        "MLflow & DagsHub experiment tracking",
        "GitHub Actions CI/CD",
        "Dockerized deployment",
        "Grafana monitoring",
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
      "Automated Python ETL pipeline that scrapes fashion product listings, standardizes and converts currency values from USD to IDR, validates data integrity with 72% unit test coverage, and loads clean datasets into CSV and Google Sheets.",
    technologies: ["Python", "BeautifulSoup", "Pandas", "ETL", "Google Sheets API", "Pytest"],
    contribution: null,
    thumbnailUrl: null,
    githubUrl: "https://github.com/apriliaaamelani/fashion-etl-data-pipeline",
    repositories: [
      {
        label: "View Source Code on GitHub",
        url: "https://github.com/apriliaaamelani/fashion-etl-data-pipeline",
      },
    ],
    demoUrl: null,
    details: {
      overview:
        "Modular extract.py, transform.py, and load.py architecture scraping fashion-studio.dicoding.dev, with automated USD-to-IDR conversion, deduplication, automated unit testing (72% coverage), and dual export to CSV and Google Sheets via gspread.",
      problem: null,
      objectives: [],
      dataset: "Fashion product listings scraped from fashion-studio.dicoding.dev.",
      methodology:
        "Product listings are scraped in extract.py, standardized, deduplicated and converted from USD to IDR in transform.py, then exported to CSV and Google Sheets (via gspread) in load.py.",
      workflow: [
        "Extract: scrape product listings",
        "Transform: USD-to-IDR conversion & deduplication",
        "Unit tests (72% coverage)",
        "Load: CSV & Google Sheets",
      ],
      results: "Automated unit testing with 72% coverage.",
      screenshots: [],
    },
  },
  {
    slug: "recommendation-system",
    title: "Hybrid Fashion Product Recommendation System",
    category: "Recommendation System",
    description:
      "Weighted hybrid recommendation engine combining TF-IDF content-based filtering and GridSearchCV-tuned SVD collaborative filtering (RMSE 1.1198), achieving 0.8242 Mean Cosine Similarity@10 and 100% catalog coverage in a Streamlit app.",
    technologies: ["Python", "Scikit-learn", "TF-IDF", "SVD", "GridSearchCV", "Streamlit"],
    contribution: null,
    thumbnailUrl: null,
    githubUrl: "https://github.com/apriliaaamelani/fashion-product-recommendation-system",
    repositories: [
      {
        label: "View Source Code on GitHub",
        url: "https://github.com/apriliaaamelani/fashion-product-recommendation-system",
      },
    ],
    demoUrl: null,
    details: {
      overview:
        "Hybrid scoring that combines TF-IDF cosine similarity with Surprise SVD collaborative filtering tuned via GridSearchCV, delivered through an interactive Streamlit interface.",
      problem: null,
      objectives: [],
      dataset: null,
      methodology:
        "A weighted hybrid score combines TF-IDF content-based cosine similarity with Surprise SVD collaborative filtering; the SVD model is tuned with GridSearchCV.",
      workflow: [
        "TF-IDF content-based filtering",
        "SVD collaborative filtering (GridSearchCV)",
        "Weighted hybrid scoring",
        "Streamlit app",
      ],
      results:
        "GridSearchCV tuning improved RMSE from 1.1282 to 1.1198 and MAE from 0.9822 to 0.9757. The system delivers 0.8242 Mean Cosine Similarity@10 and 100% catalog coverage.",
      screenshots: [],
    },
  },
  {
    slug: "spice-image-classification",
    title: "Multi-Class Spice Image Classification",
    category: "Image Classification",
    description:
      "Computer vision classification system across 8 spice classes (4,134 images) using HOG and Color Histogram feature fusion, 600-component PCA, and balanced augmentation, achieving 87.06% test accuracy via Stratified 5-Fold Cross-Validation.",
    technologies: ["Python", "OpenCV", "HOG", "Color Histogram", "PCA", "SVM", "XGBoost"],
    contribution: null,
    thumbnailUrl: null,
    githubUrl: "https://github.com/apriliaaamelani/spice-image-classification",
    repositories: [
      {
        label: "View Source Code on GitHub",
        url: "https://github.com/apriliaaamelani/spice-image-classification",
      },
    ],
    demoUrl: null,
    details: {
      overview:
        "Automated classification across 8 spice categories (4,134 images) combining Histogram of Oriented Gradients (HOG) and Color Histogram features with 600-component PCA and class-balanced augmentation, evaluated via Stratified 5-Fold Cross-Validation.",
      problem: null,
      objectives: [],
      dataset: "4,134 images across 8 spice categories.",
      methodology:
        "HOG and Color Histogram features are fused, reduced with 600-component PCA, balanced with class-balanced augmentation, and classified with SVM, XGBoost, and KNN under Stratified 5-Fold Cross-Validation.",
      workflow: [
        "Spice images (8 classes)",
        "HOG + Color Histogram features",
        "600-component PCA",
        "SVM / XGBoost / KNN",
        "Stratified 5-Fold Cross-Validation",
      ],
      results: "SVM achieved 87.06% test accuracy, ahead of XGBoost (81%) and KNN (71%).",
      screenshots: [],
    },
  },
  {
    slug: "palm-oil-leaf-disease-detection",
    title: "Palm Oil Leaf Disease Detection",
    category: "Image Classification",
    description:
      "Deep learning computer vision model built with MobileNetV2 to detect and classify diseases in oil palm leaves, deployed as an interactive web inference application using Flask and Hugging Face.",
    technologies: ["Python", "TensorFlow", "Keras", "MobileNetV2", "Flask", "Hugging Face"],
    contribution: "Model inference and deployment.",
    thumbnailUrl: null,
    githubUrl: "https://github.com/apriliaaamelani",
    repositories: [
      { label: "View Source Code on GitHub", url: "https://github.com/apriliaaamelani" },
    ],
    demoUrl: null,
    details: {
      overview:
        "Transfer learning image classification pipeline using MobileNetV2 in TensorFlow/Keras to identify leaf abnormalities in oil palm crops, packaged into an accessible inference web service with Flask and Hugging Face.",
      problem: null,
      objectives: [],
      dataset: null,
      methodology:
        "Oil palm leaf images are classified with a MobileNetV2 transfer learning model in TensorFlow/Keras, served through a Flask web service on Hugging Face.",
      workflow: ["Oil palm leaf image", "MobileNetV2 model", "Model inference", "Flask & Hugging Face deployment"],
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
