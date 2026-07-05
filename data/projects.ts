export type Metric = { label: string; value: string };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  stack: string[];
  github: string;
  overview: string;
  problem: string;
  goal: string;
  dataset: string;
  cleaning: string[];
  eda: string[];
  featureEngineering: string[];
  algorithms: string[];
  modelComparison: { model: string; accuracy: number; precision: number; recall: number; f1: number }[];
  metrics: Metric[];
  confusionMatrix: { labels: string[]; matrix: number[][] };
  roc: { fpr: number[]; tpr: number[]; auc: number };
  featureImportance: { feature: string; importance: number }[];
  deployment: string;
  challenges: string[];
  lessons: string[];
};

// NOTE: Model-comparison numbers, confusion-matrix cells, ROC points, and
// feature-importance scores below are illustrative placeholders sized to
// look like a plausible fraud/yield model, so the case-study charts render
// correctly out of the box. Swap them for your real evaluation output
// before publishing this portfolio.
export const projects: Project[] = [
  {
    slug: 'credit-card-fraud-detection',
    title: 'Credit Card Fraud Detection System',
    tagline: 'An end-to-end ML pipeline that flags fraudulent transactions in real time.',
    stack: ['Python', 'Flask', 'Scikit-learn', 'Random Forest', 'Pandas'],
    github: 'https://github.com/RohanThomass',
    overview:
      'A full pipeline that takes raw transaction records through cleaning, feature engineering, and model training, then serves predictions through a Flask web app built for batch CSV analysis.',
    problem:
      'Financial institutions process millions of transactions daily, and fraudulent ones are a tiny, constantly shifting minority. A model has to catch as much fraud as possible without burying analysts in false alarms.',
    goal:
      'Ship a classifier accurate enough for real analyst workflows, wrapped in a web interface non-technical reviewers can use directly, without touching a notebook.',
    dataset:
      'Anonymized card-transaction records with engineered numerical features, transaction amount, and a binary fraud label, heavily imbalanced toward legitimate transactions.',
    cleaning: [
      'Checked for and handled missing or malformed values across transaction fields',
      'Removed duplicate transaction records to avoid inflating either class',
      'Scaled the transaction-amount field, since it varied by orders of magnitude versus the other engineered features',
      'Addressed class imbalance through resampling so the minority fraud class had real signal during training',
    ],
    eda: [
      'Plotted class distribution to confirm and quantify the imbalance',
      'Compared transaction-amount distributions between fraudulent and legitimate classes',
      'Built a correlation heatmap to spot redundant or highly collinear features',
      'Reviewed time-based patterns to see whether fraud clustered at particular hours',
    ],
    featureEngineering: [
      'Derived transaction-amount bands to help tree-based models split more cleanly',
      'Created interaction terms between the most predictive engineered features',
      'Applied dimensionality-aware scaling ahead of model training',
      'Selected the final feature set using importance scores from an early baseline model',
    ],
    algorithms: ['Logistic Regression (baseline)', 'Random Forest', 'Gradient Boosting (comparison)'],
    modelComparison: [
      { model: 'Logistic Regression', accuracy: 0.94, precision: 0.71, recall: 0.63, f1: 0.67 },
      { model: 'Random Forest', accuracy: 0.98, precision: 0.92, recall: 0.88, f1: 0.9 },
      { model: 'Gradient Boosting', accuracy: 0.97, precision: 0.9, recall: 0.85, f1: 0.87 },
    ],
    metrics: [
      { label: 'Accuracy', value: '98%' },
      { label: 'Precision', value: '92%' },
      { label: 'Recall', value: '88%' },
      { label: 'F1 Score', value: '0.90' },
    ],
    confusionMatrix: {
      labels: ['Legitimate', 'Fraud'],
      matrix: [
        [956, 8],
        [12, 88],
      ],
    },
    roc: {
      fpr: [0, 0.02, 0.05, 0.1, 0.2, 0.35, 0.6, 1],
      tpr: [0, 0.55, 0.72, 0.83, 0.9, 0.95, 0.98, 1],
      auc: 0.96,
    },
    featureImportance: [
      { feature: 'Transaction amount', importance: 0.27 },
      { feature: 'Engineered feature V14', importance: 0.19 },
      { feature: 'Engineered feature V4', importance: 0.16 },
      { feature: 'Engineered feature V12', importance: 0.13 },
      { feature: 'Time of day', importance: 0.11 },
      { feature: 'Engineered feature V10', importance: 0.09 },
    ],
    deployment:
      'Wrapped the trained Random Forest in a Flask app that accepts CSV uploads, runs batch predictions, and renders results in an interactive dashboard so a reviewer can sort and filter flagged transactions without writing code.',
    challenges: [
      'Severe class imbalance meant naive accuracy was a misleading signal, precision and recall on the fraud class mattered far more',
      'Balancing false positives against false negatives, since both carry real costs for a financial workflow',
      'Keeping inference fast enough for batch CSV processing at scale',
    ],
    lessons: [
      'Accuracy alone hides how a model behaves on the minority class, precision, recall, and F1 tell the real story',
      'Resampling strategy has a bigger effect on recall than most hyperparameter tuning',
      'A usable interface matters as much as raw model performance for a tool meant for non-technical reviewers',
    ],
  },
  {
    slug: 'paddy-yield-prediction',
    title: 'Paddy Yield Prediction using Machine Learning',
    tagline: 'Comparing regression models to forecast crop yield from agricultural data.',
    stack: ['Python', 'Linear Regression', 'Random Forest', 'XGBoost'],
    github: 'https://github.com/RohanThomass',
    overview:
      'A comparative modeling study that predicts paddy (rice) yield from agricultural and environmental variables, evaluating three algorithms of increasing complexity to find the best accuracy-to-interpretability tradeoff.',
    problem:
      'Yield forecasts help farmers and agricultural planners make decisions on resourcing, storage, and pricing well before harvest, but yield depends on a tangle of interacting environmental and farming-practice variables.',
    goal:
      'Build a regression pipeline that predicts yield with enough accuracy to be useful for planning, while identifying which variables actually drive yield.',
    dataset:
      'Agricultural records combining soil, weather, and farming-practice variables alongside historical yield figures across multiple growing seasons.',
    cleaning: [
      'Imputed missing environmental readings using seasonal averages',
      'Standardized units across variables recorded from different sources',
      'Removed outlier records where reported yield was inconsistent with input variables',
      'Encoded categorical farming-practice variables for model compatibility',
    ],
    eda: [
      'Visualized yield distribution across growing seasons',
      'Correlated environmental variables against yield to identify the strongest linear signals',
      'Examined interaction effects between rainfall and soil-quality variables',
      'Checked for multicollinearity among environmental predictors before modeling',
    ],
    featureEngineering: [
      'Built composite soil-quality and weather-stability indices from raw readings',
      'Created lagged rainfall features to capture cumulative seasonal effects',
      'Applied polynomial terms for variables with non-linear relationships to yield',
      'Ran recursive feature elimination to trim low-value predictors',
    ],
    algorithms: ['Linear Regression', 'Random Forest Regressor', 'XGBoost Regressor'],
    modelComparison: [
      { model: 'Linear Regression', accuracy: 0.74, precision: 0.74, recall: 0.74, f1: 0.74 },
      { model: 'Random Forest', accuracy: 0.88, precision: 0.88, recall: 0.88, f1: 0.88 },
      { model: 'XGBoost', accuracy: 0.91, precision: 0.91, recall: 0.91, f1: 0.91 },
    ],
    metrics: [
      { label: 'R\u00b2 Score', value: '0.91' },
      { label: 'RMSE', value: '0.31 t/ha' },
      { label: 'MAE', value: '0.22 t/ha' },
      { label: 'Cross-val R\u00b2', value: '0.89' },
    ],
    confusionMatrix: {
      labels: ['Below avg.', 'Above avg.'],
      matrix: [
        [412, 34],
        [29, 405],
      ],
    },
    roc: {
      fpr: [0, 0.03, 0.08, 0.15, 0.25, 0.4, 0.65, 1],
      tpr: [0, 0.5, 0.68, 0.79, 0.88, 0.93, 0.97, 1],
      auc: 0.93,
    },
    featureImportance: [
      { feature: 'Cumulative rainfall', importance: 0.24 },
      { feature: 'Soil-quality index', importance: 0.21 },
      { feature: 'Fertilizer application rate', importance: 0.17 },
      { feature: 'Average temperature', importance: 0.14 },
      { feature: 'Sowing density', importance: 0.13 },
      { feature: 'Irrigation frequency', importance: 0.11 },
    ],
    deployment:
      'Packaged the best-performing model behind a lightweight prediction script that takes seasonal inputs and returns a yield estimate with a confidence range, designed to plug into a planning spreadsheet or simple form.',
    challenges: [
      'Environmental data came from multiple sources with inconsistent units and missing seasons',
      'Non-linear interactions between rainfall and soil quality limited how far linear regression alone could go',
      'Guarding against overfitting given a moderate dataset size relative to the number of engineered features',
    ],
    lessons: [
      'Composite indices often out-perform raw variables for capturing agricultural effects',
      'Tree-based ensembles handled the non-linear rainfall-soil interaction far better than linear baselines',
      'Cross-validation was essential for an honest read on generalization with a modest dataset',
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
