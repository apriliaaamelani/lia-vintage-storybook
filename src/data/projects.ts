import shot0 from "@/assets/projects/screenshots/grafana_dashboard.png";
import shot1 from "@/assets/projects/screenshots/etl.png";
import shot2 from "@/assets/projects/screenshots/recommendation.png";
import shot3 from "@/assets/projects/screenshots/SVM_hog+c.png";
import shot4 from "@/assets/projects/screenshots/palmoil.png";
import shot5 from "@/assets/projects/screenshots/grafana_alerting.png";
import shot6 from "@/assets/projects/screenshots/prometheus_metrics.png";
import shot7 from "@/assets/projects/screenshots/ssdas.png";
import shot8 from "@/assets/projects/screenshots/model_inference_demo.png";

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
  /** Tags shown on the project card. */
  technologies: string[];
  thumbnailUrl: string | null;
  /** The repository the "GitHub" button on the card opens. */
  githubUrl: string | null;
  /** Repository buttons in the detail view. Use two entries with their own labels for a multi-repo project. */
  repositories: { label: string; url: string }[];
  demoUrl: string | null;
  /**
   * The nine sections of the detail view. In the text fields, wrap words in
   * **double asterisks** to make them bold and in `backticks` for file or tool names.
   */
  details: {
    problem: string | null;
    objectives: string | null;
    dataset: string | null;
    methodology: string | null;
    /** Steps of the workflow diagram, in order. */
    workflow: string[];
    /** Pill badges in the detail view. */
    technologies: string[];
    contribution: string | null;
    results: string | null;
    /** Key numbers shown as callout cards above the results text. */
    metrics: { value: string; label: string }[];
    /** Set `url` to an imported image to fill the screenshot frame. */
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
    thumbnailUrl: shot0,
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
      problem:
        "Machine learning models developed solely in static notebooks often fail to transition reliably into production due to manual data preprocessing, untracked experiments, environment inconsistencies, and the absence of post-deployment monitoring.",
      objectives:
        "Design and implement an end-to-end MLOps architecture for diabetes risk prediction that automates data preprocessing, systematically tracks experiments and hyperparameters, automates CI/CD builds and containerization, and monitors system and model health in real time.",
      dataset:
        "Structured clinical health dataset containing patient diagnostic attributes (such as glucose concentration, BMI, blood pressure, insulin levels, age, and diabetes pedigree metrics) used for binary diabetes risk classification.",
      methodology:
        "Architected a decoupled two-repository MLOps system: (1) an automated data preprocessing and validation pipeline (`diabetes-mlops-data-pipeline`), and (2) an experimentation, CI/CD, and observability pipeline (`diabetes-mlops-training-observability`) featuring hyperparameter tuning (`modelling_tuning.py`), MLflow experiment tracking hosted on DagsHub, automated GitHub Actions CI/CD workflows (`ci-mlflow.yml`), Docker containerization, and Grafana telemetry dashboards.",
      workflow: [
        "Raw Clinical Data",
        "Automated Preprocessing & Validation",
        "Model Training & Hyperparameter Tuning",
        "MLflow & DagsHub Experiment Tracking",
        "GitHub Actions CI/CD & Docker Build",
        "Inference Service & Grafana Monitoring",
      ],
      technologies: [
        "Python",
        "Scikit-learn",
        "Pandas",
        "MLflow",
        "DagsHub",
        "GitHub Actions",
        "Docker",
        "Grafana",
      ],
      contribution:
        "Architected and built the complete two-repository MLOps lifecycle end to end, including modular preprocessing scripts, hyperparameter tuning with MLflow logging on DagsHub, automated GitHub Actions CI/CD pipelines, Docker image packaging, and Grafana monitoring dashboards.",
      results:
        "Delivered a fully reproducible, version-controlled MLOps workflow with centralized experiment and artifact tracking on DagsHub, automated CI/CD model builds via GitHub Actions and Docker, and real-time operational and inference metric observability in Grafana.",
      metrics: [],
      screenshots: [
        { url: shot0, caption: "Grafana monitoring dashboard" },
        { url: shot5, caption: "Grafana alert notifications" },
        { url: shot6, caption: "Prometheus metrics" },
        { url: shot7, caption: "DagsHub experiment tracking" },
        { url: shot8, caption: "Model inference results" },
      ],
    },
  },
  {
    slug: "fashion-ecommerce-etl",
    title: "Fashion E-Commerce ETL Data Pipeline",
    category: "ETL",
    description:
      "Automated Python ETL pipeline that scrapes fashion product listings, standardizes and converts currency values from USD to IDR, validates data integrity with 72% unit test coverage, and loads clean datasets into CSV and Google Sheets.",
    technologies: ["Python", "BeautifulSoup", "Pandas", "ETL", "Google Sheets API", "Pytest"],
    thumbnailUrl: shot1,
    githubUrl: "https://github.com/apriliaaamelani/fashion-etl-data-pipeline",
    repositories: [
      {
        label: "View Source Code on GitHub",
        url: "https://github.com/apriliaaamelani/fashion-etl-data-pipeline",
      },
    ],
    demoUrl: null,
    details: {
      problem:
        "Raw e-commerce product listings scraped from the web frequently contain inconsistent HTML structures, foreign currency pricing, missing fields, and duplicate entries, making them unreliable for downstream analytics without automated cleaning and validation.",
      objectives:
        "Build a modular, automated Python ETL (Extract, Transform, Load) pipeline that extracts fashion product listings, standardizes and converts pricing into Indonesian Rupiah (IDR), validates data reliability through automated unit tests, and loads clean datasets into local and cloud destinations.",
      dataset:
        "Live web-scraped fashion catalog data extracted from `fashion-studio.dicoding.dev`, capturing product titles, prices, ratings, available colors, sizes, and gender categories.",
      methodology:
        "Engineered a decoupled three-stage Python ETL architecture (`extract.py`, `transform.py`, `load.py`). `extract.py` parses HTML product listings using `requests` and `BeautifulSoup`; `transform.py` removes invalid or duplicate rows, standardizes data types, and converts USD prices to IDR; `load.py` exports clean datasets to local CSV files and syncs directly to Google Sheets via `gspread`. Automated unit tests were built using `pytest` to verify pipeline integrity.",
      workflow: [
        "Web Source (fashion-studio.dicoding.dev)",
        "Extract (BeautifulSoup HTML Scraper)",
        "Transform (Cleaning, Deduplication & USD-to-IDR Conversion)",
        "Automated Unit Testing (Pytest)",
        "Load (CSV & Google Sheets API)",
      ],
      technologies: [
        "Python",
        "Requests",
        "BeautifulSoup",
        "Pandas",
        "Google Sheets API (gspread)",
        "Pytest",
      ],
      contribution:
        "Designed and implemented the modular ETL codebase (`extract.py`, `transform.py`, `load.py`), configured Google Sheets API integration, and wrote automated unit tests covering extraction, transformation, and loading functions.",
      results:
        "Automated end-to-end ingestion and currency transformation from raw HTML into structured CSV and Google Sheets outputs, validated by automated `pytest` unit tests achieving **72% code coverage**.",
      metrics: [{ value: "72%", label: "Code coverage" }],
      screenshots: [{ url: shot1, caption: "ETL pipeline test coverage report" }],
    },
  },
  {
    slug: "recommendation-system",
    title: "Hybrid Fashion Product Recommendation System",
    category: "Recommendation System",
    description:
      "Weighted hybrid recommendation engine combining TF-IDF content-based filtering and GridSearchCV-tuned SVD collaborative filtering (RMSE 1.1198), achieving 0.8242 Mean Cosine Similarity@10 and 100% catalog coverage in a Streamlit app.",
    technologies: ["Python", "Scikit-learn", "TF-IDF", "SVD", "GridSearchCV", "Streamlit"],
    thumbnailUrl: shot2,
    githubUrl: "https://github.com/apriliaaamelani/fashion-product-recommendation-system",
    repositories: [
      {
        label: "View Source Code on GitHub",
        url: "https://github.com/apriliaaamelani/fashion-product-recommendation-system",
      },
    ],
    demoUrl: null,
    details: {
      problem:
        "Pure collaborative filtering models struggle with cold-start limitations on newly added or sparsely rated items, whereas pure content-based filtering tends to over-specialize and limit product discovery across a catalog.",
      objectives:
        "Develop a weighted hybrid recommendation engine combining content similarity with tuned collaborative filtering to generate accurate, diverse top-10 fashion product recommendations inside an interactive web app.",
      dataset:
        "Fashion product and interaction dataset (`fashion_products.csv`) containing product metadata (brand, category, color, size, price) alongside user-item rating records.",
      methodology:
        "Built a dual-branch recommendation architecture: (1) a Content-Based Filtering branch using TF-IDF vectorization on product metadata and cosine similarity, and (2) a Collaborative Filtering branch using Singular Value Decomposition (SVD) optimized via `GridSearchCV`. Combined both predictions using a Weighted Hybrid Scoring formula and deployed the engine in an interactive Streamlit web application (`app.py`).",
      workflow: [
        "Fashion Catalog & User Ratings (`fashion_products.csv`)",
        "Content-Based Branch (TF-IDF + Cosine Similarity) & Collaborative Branch (GridSearchCV-Tuned SVD)",
        "Weighted Hybrid Score Fusion",
        "Top-10 Personalized Ranking",
        "Interactive Streamlit Web App",
      ],
      technologies: [
        "Python",
        "Pandas",
        "NumPy",
        "Scikit-learn",
        "Surprise (SVD)",
        "TF-IDF",
        "GridSearchCV",
        "Streamlit",
      ],
      contribution:
        "Engineered both filtering branches, performed `GridSearchCV` hyperparameter tuning for SVD, formulated the weighted hybrid scoring mechanism, evaluated ranking similarity and catalog coverage metrics, and built the Streamlit UI.",
      results:
        "Hyperparameter tuning with `GridSearchCV` reduced SVD **RMSE from 1.1282 to 1.1198** and **MAE from 0.9822 to 0.9757** over baseline. The Weighted Hybrid model achieved **0.8242 Mean Cosine Similarity@10** and **100.00% Catalog Coverage** across top-10 recommendations.",
      metrics: [
        { value: "1.1198", label: "SVD RMSE (from 1.1282)" },
        { value: "0.9757", label: "SVD MAE (from 0.9822)" },
        { value: "0.8242", label: "Mean Cosine Similarity@10" },
        { value: "100.00%", label: "Catalog Coverage" },
      ],
      screenshots: [{ url: shot2, caption: "Fashion product recommendations" }],
    },
  },
  {
    slug: "spice-image-classification",
    title: "Multi-Class Spice Image Classification",
    category: "Image Classification",
    description:
      "Computer vision classification system across 8 spice classes (4,134 images) using HOG and Color Histogram feature fusion, 600-component PCA, and balanced augmentation, achieving 87.06% test accuracy via Stratified 5-Fold Cross-Validation.",
    technologies: ["Python", "OpenCV", "HOG", "Color Histogram", "PCA", "SVM", "XGBoost"],
    thumbnailUrl: shot3,
    githubUrl: "https://github.com/apriliaaamelani/spice-image-classification",
    repositories: [
      {
        label: "View Source Code on GitHub",
        url: "https://github.com/apriliaaamelani/spice-image-classification",
      },
    ],
    demoUrl: null,
    details: {
      problem:
        "Automated visual identification of culinary spices is challenging due to strong inter-class similarity in color, surface texture, and irregular organic shapes under varying lighting conditions.",
      objectives:
        "Build and empirically benchmark a computer vision and machine learning classification pipeline capable of accurately distinguishing 8 spice categories using handcrafted shape and color feature fusion.",
      dataset:
        "Public multi-class spice image dataset from Mendeley Data containing **4,134 images** across **8 spice classes**: Black Cardamom, Black Pepper, Cinnamomum Tamala, Cinnamon, Clove, Fenugreek, Garlic, and Red Chili.",
      methodology:
        "Applied class-balanced image augmentation to address class distribution differences, extracted handcrafted visual descriptors by fusing **Histogram of Oriented Gradients (HOG)** for structural edge patterns with **Color Histograms** (`OpenCV`) for color distribution, reduced dimensionality to **600 components via PCA**, and benchmarked **SVM**, **XGBoost**, and **KNN** using **Stratified 5-Fold Cross-Validation**.",
      workflow: [
        "Spice Image Dataset (4,134 Images, 8 Classes)",
        "Preprocessing & Class-Balanced Augmentation",
        "Feature Fusion (HOG + Color Histogram)",
        "Dimensionality Reduction (600-Component PCA)",
        "Stratified 5-Fold Cross-Validation (SVM vs. XGBoost vs. KNN)",
      ],
      technologies: ["Python", "OpenCV", "NumPy", "Scikit-learn", "XGBoost", "HOG", "PCA"],
      contribution:
        "Designed the HOG + Color Histogram feature fusion and PCA pipeline, implemented class-balanced augmentation, executed fold-by-fold Stratified 5-Fold Cross-Validation benchmarks across SVM, XGBoost, and KNN, and authored the empirical research analysis.",
      results:
        "Evaluated via Stratified 5-Fold Cross-Validation, **Support Vector Machine (SVM) achieved 87.06% test accuracy**, outperforming **XGBoost (81.00% test accuracy)** and **K-Nearest Neighbors (71.00% test accuracy)** across all 8 spice classes.",
      metrics: [
        { value: "87.06%", label: "SVM test accuracy" },
        { value: "81.00%", label: "XGBoost test accuracy" },
        { value: "71.00%", label: "KNN test accuracy" },
      ],
      screenshots: [{ url: shot3, caption: "SVM confusion matrix for spice classification" }],
    },
  },
  {
    slug: "palm-oil-leaf-disease-detection",
    title: "Palm Oil Leaf Disease Detection",
    category: "Image Classification",
    description:
      "Deep learning computer vision model built with MobileNetV2 to detect and classify diseases in oil palm leaves, deployed as an interactive web inference application using Flask and Hugging Face.",
    technologies: ["Python", "TensorFlow", "Keras", "MobileNetV2", "Flask", "Hugging Face"],
    thumbnailUrl: shot4,
    githubUrl: "https://github.com/apriliaaamelani",
    repositories: [
      { label: "View Source Code on GitHub", url: "https://github.com/apriliaaamelani" },
    ],
    demoUrl: null,
    details: {
      problem:
        "Early detection of foliar diseases and abnormalities in oil palm plantations is critical to preventing crop yield loss, yet manual field inspection is slow, labor-intensive, and prone to human subjectivity.",
      objectives:
        "Develop a lightweight deep learning image classification model using transfer learning to detect diseases in oil palm leaves and deploy it as an accessible web inference application.",
      dataset:
        "Labeled image dataset of oil palm leaves spanning healthy foliage and diseased/abnormal leaf conditions, preprocessed with standardized resizing, pixel normalization, and data augmentation.",
      methodology:
        "Leveraged transfer learning with **MobileNetV2** in **TensorFlow/Keras** to extract spatial leaf texture and lesion features efficiently with low computational overhead. Fine-tuned the classification layers on augmented leaf images and deployed the trained model inside a **Flask** web application hosted on **Hugging Face**.",
      workflow: [
        "Oil Palm Leaf Image Dataset",
        "Image Resizing, Normalization & Augmentation",
        "Transfer Learning (MobileNetV2 Feature Extraction & Fine-Tuning)",
        "Model Validation & Error Analysis",
        "Flask & Hugging Face Web Inference App",
      ],
      technologies: ["Python", "TensorFlow", "Keras", "MobileNetV2", "Flask", "Hugging Face"],
      contribution:
        "Built the image preprocessing and augmentation workflow, trained and fine-tuned the MobileNetV2 classifier, evaluated model predictions, and developed the Flask inference web service deployed on Hugging Face.",
      results:
        "Delivered a lightweight, end-to-end computer vision web application capable of classifying healthy versus diseased oil palm leaves in real time through a browser-based Flask and Hugging Face interface.",
      metrics: [],
      screenshots: [{ url: shot4, caption: "Oil palm leaf analysis and detection results" }],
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
