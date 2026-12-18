/* ==========================================================================
   SKILLORA — CURRICULUM-ALIGNED LABS, INTERVIEW & QUIZ DATA
   ========================================================================== */

const PROJECT_LABS = [
  {
    id: "proj_house_prices",
    title: "House Price Regression & Streamlit App",
    category: "Beginner",
    weekRef: "Phase 1 · Week 4",
    estHours: "4h",
    description: "End-to-end House Prices EDA, ColumnTransformer + Ridge/LinearRegression pipeline, joblib serialization, and live Streamlit UI.",
    stack: ["Scikit-learn", "Pandas", "Streamlit"],
    architecture: "CSV Data -> EDA & Cleaning -> ColumnTransformer -> Linear/Ridge -> model.pkl -> Streamlit UI",
    githubUrl: "https://github.com/KrishnaJ4F/housing-price-prediction-streamlit-app",
    quickstart: "git clone https://github.com/KrishnaJ4F/housing-price-prediction-streamlit-app.git\ncd housing-price-prediction-streamlit-app\npip install -r requirements.txt\nstreamlit run app.py",
    resources: [
      { type: "repo", label: "KrishnaJ4F/housing-price-prediction-streamlit-app", url: "https://github.com/KrishnaJ4F/housing-price-prediction-streamlit-app" },
      { type: "dataset", label: "Kaggle: House Prices Competition Dataset", url: "https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques/data" },
      { type: "docs", label: "Streamlit Get Started Docs", url: "https://docs.streamlit.io/get-started" }
    ],
    steps: [
      "Perform full EDA & log-transform skewed target SalePrice",
      "Handle missing numerical/categorical values inside sklearn Pipeline",
      "Evaluate RMSE & R2 with 5-fold cross-validation",
      "Save pipeline with joblib and deploy interactive Streamlit app"
    ]
  },
  {
    id: "proj_sentiment_nlp",
    title: "NLP Sentiment Analysis Web App",
    category: "Intermediate",
    weekRef: "Phase 2 · Week 6",
    estHours: "4h",
    description: "Text cleaning, lemmatization, TF-IDF vectorization, and Logistic Regression classifier deployed as a live sentiment analyzer.",
    stack: ["NLTK", "TF-IDF", "Scikit-learn", "Streamlit"],
    architecture: "Raw Reviews -> Regex/Stopwords -> TfidfVectorizer -> LogisticRegression -> Streamlit App",
    githubUrl: "https://github.com/sonalshinde24/sentiment-analysis-reviews",
    quickstart: "git clone https://github.com/sonalshinde24/sentiment-analysis-reviews.git\ncd sentiment-analysis-reviews\npip install -r requirements.txt\nstreamlit run app.py",
    resources: [
      { type: "repo", label: "sonalshinde24/sentiment-analysis-reviews (TF-IDF + Streamlit)", url: "https://github.com/sonalshinde24/sentiment-analysis-reviews" },
      { type: "repo", label: "roshan7783/Sentiment-Analyzer (TF-IDF + BERT)", url: "https://github.com/roshan7783/Sentiment-Analyzer" },
      { type: "docs", label: "Scikit-learn Working With Text Data Guide", url: "https://scikit-learn.org/stable/tutorial/text_analytics/working_with_text_data.html" }
    ],
    steps: [
      "Build reusable text cleaning and tokenization function",
      "Compare CountVectorizer vs TfidfVectorizer F1 scores",
      "Serialize vectorizer + classifier pipeline with joblib",
      "Deploy real-time prediction app on Streamlit Cloud"
    ]
  },
  {
    id: "proj_churn_api",
    title: "Customer Churn Predictor & FastAPI",
    category: "Intermediate",
    weekRef: "Phase 2 · Week 7",
    estHours: "6h",
    description: "Train an XGBoost classifier on imbalanced telco churn data, track runs in MLflow, explain with SHAP, and serve via FastAPI.",
    stack: ["XGBoost", "MLflow", "SHAP", "FastAPI"],
    architecture: "Telco CSV -> Stratified Split -> SMOTE/Weights -> XGBoost + MLflow -> FastAPI (/predict) -> Docker",
    githubUrl: "https://github.com/Anktw/Customer-Segmentation-Churn-Prediction-System",
    quickstart: "git clone https://github.com/Anktw/Customer-Segmentation-Churn-Prediction-System.git\ncd Customer-Segmentation-Churn-Prediction-System\npip install -r requirements.txt",
    resources: [
      { type: "repo", label: "Anktw/Customer-Segmentation-Churn-Prediction-System", url: "https://github.com/Anktw/Customer-Segmentation-Churn-Prediction-System" },
      { type: "repo", label: "SamikshaSolanke/Telcom-Customer-Churn-Predictor", url: "https://github.com/SamikshaSolanke/Telcom-Customer-Churn-Predictor" },
      { type: "dataset", label: "Kaggle: Telco Customer Churn Dataset", url: "https://www.kaggle.com/datasets/blastchar/telco-customer-churn" },
      { type: "docs", label: "FastAPI Official User Guide", url: "https://fastapi.tiangolo.com/tutorial/" }
    ],
    steps: [
      "Exploratory data analysis & class imbalance inspection",
      "Log LogisticRegression, RandomForest, and XGBoost runs in MLflow",
      "Tune hyperparameters with RandomizedSearchCV & PR-AUC target",
      "Wrap inference pipeline in FastAPI endpoint with Pydantic validation",
      "Add Dockerfile and README with architecture diagram"
    ]
  },
  {
    id: "proj_cnn_vision",
    title: "PyTorch CNN Image Classifier (Transfer Learning)",
    category: "Advanced",
    weekRef: "Phase 3 · Week 10",
    estHours: "5h",
    description: "Train and fine-tune ResNet architectures in PyTorch using DataLoader augmentation, learning-rate scheduling, and evaluation metrics.",
    stack: ["PyTorch", "Torchvision", "ResNet", "Gradio"],
    architecture: "Images -> DataLoader Transforms -> Pretrained ResNet -> Fine-tuned Classifier -> Inference UI",
    githubUrl: "https://github.com/pytorch/examples",
    quickstart: "git clone https://github.com/pytorch/examples.git\ncd examples/imagenet\npip install -r requirements.txt",
    resources: [
      { type: "repo", label: "pytorch/examples (Official PyTorch Vision & ResNet Examples)", url: "https://github.com/pytorch/examples" },
      { type: "docs", label: "PyTorch Transfer Learning for Computer Vision Tutorial", url: "https://pytorch.org/tutorials/beginner/transfer_learning_tutorial.html" },
      { type: "dataset", label: "Torchvision Datasets (CIFAR-10 / ImageNet / Food101)", url: "https://pytorch.org/vision/stable/datasets.html" }
    ],
    steps: [
      "Set up PyTorch Dataset and DataLoader with random crop & flip augmentation",
      "Load pretrained ResNet-18 / ResNet-50 and replace final linear head",
      "Train with CrossEntropyLoss, AdamW, and CosineAnnealingLR",
      "Evaluate confusion matrix, top-1 accuracy, and export model weights"
    ]
  },
  {
    id: "proj_nanogpt",
    title: "Mini GPT / Transformer from Scratch",
    category: "Advanced",
    weekRef: "Phase 3 · Week 11",
    estHours: "8h",
    description: "Implement multi-head causal self-attention, positional embeddings, LayerNorm, and training loop in PyTorch.",
    stack: ["PyTorch", "Transformers", "CUDA/Colab"],
    architecture: "Token IDs -> Token + Pos Emb -> Causal Multi-Head Attention -> MLP Blocks -> LM Head -> Sampling",
    githubUrl: "https://github.com/karpathy/build-nanogpt",
    quickstart: "git clone https://github.com/karpathy/build-nanogpt.git\ncd build-nanogpt\npython train_gpt2.py",
    resources: [
      { type: "repo", label: "karpathy/build-nanogpt (Step-by-step GPT-2 from Scratch)", url: "https://github.com/karpathy/build-nanogpt" },
      { type: "repo", label: "karpathy/nanoGPT (Fastest Medium-scale GPT Training)", url: "https://github.com/karpathy/nanoGPT" },
      { type: "docs", label: "Hugging Face NLP Course — Transformer Architecture", url: "https://huggingface.co/learn/nlp-course/chapter1/1" }
    ],
    steps: [
      "Implement character/BPE tokenizer and batch loader",
      "Build causal self-attention mask (tril) and multi-head block",
      "Train model on TinyShakespeare and plot train/val loss",
      "Generate coherent samples with temperature & top-k decoding"
    ]
  },
  {
    id: "proj_rag_assistant",
    title: "Hybrid RAG Document Assistant",
    category: "Generative AI",
    weekRef: "Phase 4 · Weeks 15–16",
    estHours: "8h",
    description: "Retrieval-augmented QA pipeline combining semantic embeddings, ChromaDB/FAISS vector search, and citation grounding.",
    stack: ["LangChain", "ChromaDB", "SentenceTransformers", "FastAPI"],
    architecture: "PDF/Docs -> Recursive Chunker -> Embeddings -> ChromaDB -> Top-K Retrieval -> Grounded LLM Answer",
    githubUrl: "https://github.com/Gees14/enterprise-rag-document-assistant",
    quickstart: "git clone https://github.com/Gees14/enterprise-rag-document-assistant.git\ncd enterprise-rag-document-assistant",
    resources: [
      { type: "repo", label: "Gees14/enterprise-rag-document-assistant (FastAPI + ChromaDB)", url: "https://github.com/Gees14/enterprise-rag-document-assistant" },
      { type: "repo", label: "langchain-ai/rag-from-scratch (Official RAG Course Notebooks)", url: "https://github.com/langchain-ai/rag-from-scratch" },
      { type: "repo", label: "chroma-core/chroma (Vector Database)", url: "https://github.com/chroma-core/chroma" }
    ],
    steps: [
      "Chunk technical PDFs with overlap metadata (page, source)",
      "Index chunks in ChromaDB/FAISS with SentenceTransformers",
      "Build hybrid retrieval + source citation prompt template",
      "Evaluate retrieval recall@k and faithfulness on 20 test queries"
    ]
  },
  {
    id: "proj_mlops_drift",
    title: "Production MLOps CI/CD & Drift Monitor",
    category: "Industry",
    weekRef: "Phase 4 · Weeks 13–14",
    estHours: "7h",
    description: "Multi-stage Dockerized FastAPI service with GitHub Actions automated pytest CI and Evidently AI data drift reports.",
    stack: ["Docker", "GitHub Actions", "FastAPI", "Evidently AI"],
    architecture: "Git Push -> GitHub Actions (Lint + Pytest) -> Multi-stage Docker -> FastAPI -> Evidently Drift Report",
    githubUrl: "https://github.com/evidentlyai/evidently",
    quickstart: "git clone https://github.com/evidentlyai/evidently.git\npip install evidently fastapi uvicorn",
    resources: [
      { type: "repo", label: "evidentlyai/evidently (ML & LLM Drift Monitoring)", url: "https://github.com/evidentlyai/evidently" },
      { type: "docs", label: "Evidently AI Documentation & Tutorials", url: "https://docs.evidentlyai.com/" },
      { type: "docs", label: "Docker Multi-Stage Builds & Best Practices", url: "https://docs.docker.com/build/building/multi-stage/" }
    ],
    steps: [
      "Write unit & API integration tests using FastAPI TestClient",
      "Configure GitHub Actions workflow on push/PR",
      "Create slim multi-stage Dockerfile with non-root user",
      "Generate HTML data drift monitoring report with Evidently AI"
    ]
  }
];

const INTERVIEW_BANK = [
  {
    id: "iq_ml_1",
    code: "ML-01",
    domain: "Machine Learning",
    difficulty: "Medium",
    topic: "Regularization",
    question: "Explain the Bias-Variance Tradeoff and how L1 vs L2 regularization affect it.",
    answer: "Bias is error from overly simple assumptions (underfitting), whereas variance is sensitivity to training set fluctuations (overfitting). Regularization adds a penalty to model weights, increasing bias slightly while sharply lowering variance. L1 (Lasso) penalizes sum(|w|) and drives weak feature weights to exact zero (sparse feature selection). L2 (Ridge) penalizes sum(w^2) and shrinks correlated weights smoothly toward zero."
  },
  {
    id: "iq_ml_2",
    code: "ML-02",
    domain: "Machine Learning",
    difficulty: "Hard",
    topic: "Evaluation Metrics",
    question: "When should you prefer Precision-Recall AUC over ROC-AUC?",
    answer: "On severely imbalanced datasets (e.g., 0.5% fraud), ROC-AUC can appear optimistically high because True Negatives dominate the False Positive Rate denominator. Precision-Recall AUC ignores True Negatives and evaluates positive-class Precision vs Recall directly, making false-positive spikes immediately visible."
  },
  {
    id: "iq_ml_3",
    code: "ML-03",
    domain: "Machine Learning",
    difficulty: "Medium",
    topic: "Data Leakage",
    question: "Why is applying SMOTE or StandardScaler before train_test_split a critical bug?",
    answer: "Fitting scalers or generating synthetic SMOTE neighbors on the full dataset leaks distributional statistics and nearest-neighbor structure from the test set into training. Always split first (or wrap preprocessing inside an sklearn/imblearn Pipeline) so validation/test metrics reflect true unseen generalization."
  },
  {
    id: "iq_py_1",
    code: "PY-01",
    domain: "Python",
    difficulty: "Easy",
    topic: "Python Internals",
    question: "What is the difference between a list, tuple, and NumPy ndarray for numerical workloads?",
    answer: "Python lists store heterogeneous object pointers scattered in memory; tuples are immutable sequences of object pointers. A NumPy ndarray stores homogeneous typed values in a contiguous memory block, enabling SIMD/C-level vectorized operations without per-element Python interpreter overhead."
  },
  {
    id: "iq_py_2",
    code: "PY-02",
    domain: "Python",
    difficulty: "Medium",
    topic: "Performance",
    question: "How do Python generators help when training or preprocessing large ML datasets?",
    answer: "Generators yield one item or batch lazily on demand instead of materializing the entire dataset in RAM. This keeps memory footprint O(batch_size) when streaming millions of text lines or image paths."
  },
  {
    id: "iq_dl_1",
    code: "DL-01",
    domain: "Deep Learning",
    difficulty: "Medium",
    topic: "Optimization",
    question: "Why do deep networks suffer from vanishing gradients and how do Residual Connections & LayerNorm help?",
    answer: "Repeated multiplication of small derivatives (<1) during backpropagation shrinks gradients exponentially in early layers. Residual skip connections (x + F(x)) create an unimpeded gradient highway (derivative 1 + dF/dx), while Normalization layers stabilize activation scale across depth."
  },
  {
    id: "iq_dl_2",
    code: "DL-02",
    domain: "Deep Learning",
    difficulty: "Hard",
    topic: "Transformers",
    question: "Why does Scaled Dot-Product Attention divide QK^T by sqrt(d_k)?",
    answer: "When Q and K entries have unit variance, the dot product across d_k dimensions has variance d_k. For large d_k, large logits push softmax into flat saturation regions with near-zero gradients. Dividing by sqrt(d_k) restores unit variance."
  },
  {
    id: "iq_nlp_1",
    code: "NLP-01",
    domain: "NLP & GenAI",
    difficulty: "Medium",
    topic: "RAG Systems",
    question: "How do you diagnose and fix hallucinations in a RAG pipeline?",
    answer: "Separate retrieval failures from generation failures: first measure Context Recall@k and chunk boundary quality (add overlap, hybrid BM25 + dense search, or reranking). Then enforce grounded system prompts with inline source citations and abstention when retrieved context lacks the answer."
  },
  {
    id: "iq_sql_1",
    code: "SQL-01",
    domain: "SQL & Stats",
    difficulty: "Medium",
    topic: "Window Functions",
    question: "How do ROW_NUMBER(), RANK(), and DENSE_RANK() differ on tied values?",
    answer: "For scores [100, 100, 90]: ROW_NUMBER assigns 1, 2, 3 (arbitrary tie-break); RANK assigns 1, 1, 3 (leaves a gap); DENSE_RANK assigns 1, 1, 2 (no gap)."
  },
  {
    id: "iq_hr_1",
    code: "HR-01",
    domain: "HR Behavioral",
    difficulty: "Medium",
    topic: "STAR Method",
    question: "Tell me about an ML project where your initial model failed or underperformed. How did you debug it?",
    answer: "Structure with STAR: Situation (dataset/business goal), Task (target metric), Action (error analysis, discovered data leakage or class imbalance, changed feature pipeline and validation strategy), Result (quantified metric improvement + production deployment outcome)."
  }
];

const ASSESSMENTS_BANK = [
  {
    id: "quiz_p1",
    title: "Phase 1 Checkpoint: Python, NumPy & Math",
    type: "Phase Quiz",
    durationMins: 15,
    questions: [
      {
        q: "Which NumPy operation computes the dot product of two 1D vectors a and b?",
        opts: ["np.dot(a, b)", "np.concatenate([a, b])", "np.hstack(a, b)", "a / b"],
        correct: 0,
        explain: "np.dot(a, b) (or a @ b) computes the inner dot product of two vectors."
      },
      {
        q: "Why is the Chain Rule essential for training neural networks?",
        opts: [
          "It initializes random weights from a normal distribution",
          "It computes gradients of loss with respect to earlier-layer weights through composed functions",
          "It converts categorical features to one-hot vectors",
          "It eliminates the need for a learning rate"
        ],
        correct: 1,
        explain: "Backpropagation applies the calculus chain rule layer by layer from output loss back to input weights."
      },
      {
        q: "In Bayes' Theorem P(A|B) = P(B|A) * P(A) / P(B), what is P(A)?",
        opts: ["Likelihood", "Posterior probability", "Prior probability", "Marginal evidence"],
        correct: 2,
        explain: "P(A) is the prior probability before observing evidence B."
      },
      {
        q: "For Logistic Regression binary classification, which loss function is minimized?",
        opts: ["Mean Squared Error", "Binary Cross-Entropy (Log Loss)", "Hinge Loss", "Cosine Distance"],
        correct: 1,
        explain: "Sigmoid outputs probabilities; Binary Cross-Entropy keeps the optimization objective convex for logistic regression."
      }
    ]
  },
  {
    id: "quiz_p2",
    title: "Phase 2 Checkpoint: Core ML, Ensembles & NLP",
    type: "Weekly Test",
    durationMins: 15,
    questions: [
      {
        q: "Which hyperparameter in GradientBoostingClassifier directly scales each tree's contribution to reduce overfitting?",
        opts: ["bootstrap=True", "learning_rate (shrinkage)", "oob_score=True", "criterion='gini'"],
        correct: 1,
        explain: "learning_rate shrinks each tree's update step, requiring more trees but improving generalization."
      },
      {
        q: "Why does Random Forest sample a random subset of features (max_features) at each split?",
        opts: [
          "To make every tree identical",
          "To decorrelate trees so dominant predictors do not control every split",
          "To skip bootstrap sampling",
          "To increase individual tree bias intentionally to 100%"
        ],
        correct: 1,
        explain: "Feature subsampling decorrelates trees, which maximizes the variance reduction from averaging."
      },
      {
        q: "What does IDF in TF-IDF penalize?",
        opts: [
          "Rare domain-specific words",
          "Words that appear frequently across almost all documents in the corpus",
          "Short sentences",
          "Numeric columns"
        ],
        correct: 1,
        explain: "Inverse Document Frequency downweights ubiquitous terms across the corpus while boosting discriminative terms."
      },
      {
        q: "Which validation strategy preserves class ratios across every fold on imbalanced classification?",
        opts: ["LeaveOneOut", "StratifiedKFold", "ShuffleSplit without stratify", "KMeans"],
        correct: 1,
        explain: "StratifiedKFold maintains the target class distribution in each train/validation fold."
      }
    ]
  },
  {
    id: "quiz_p34",
    title: "Phase 3 & 4 Checkpoint: Deep Learning, Transformers & MLOps",
    type: "Phase Exam",
    durationMins: 20,
    questions: [
      {
        q: "In PyTorch, what happens if you forget optimizer.zero_grad() inside the training loop?",
        opts: [
          "Weights are reset to zero each epoch",
          "Gradients accumulate across batches instead of resetting",
          "The model switches to eval() mode",
          "CUDA memory is freed automatically"
        ],
        correct: 1,
        explain: "PyTorch accumulates .grad buffers by default, so zero_grad() is required before each backward step."
      },
      {
        q: "What is the purpose of model.eval() and torch.no_grad() during inference?",
        opts: [
          "To enable Dropout and save gradients",
          "To freeze BatchNorm/Dropout in inference behavior and skip autograd graph tracking",
          "To increase learning rate",
          "To convert tensors to Python lists"
        ],
        correct: 1,
        explain: "eval() disables dropout/uses running stats in BatchNorm, while no_grad() saves memory and compute."
      },
      {
        q: "In a RAG system, what causes answers to miss relevant facts that exist in the source PDF?",
        opts: [
          "Retrieval failure (poor chunking, low top-k, or weak embeddings)",
          "Too many unit tests",
          "Using multi-stage Docker builds",
          "Setting temperature = 0"
        ],
        correct: 0,
        explain: "If the relevant chunk is never retrieved in top-k context, the LLM cannot cite or use it."
      },
      {
        q: "Why use multi-stage Docker builds for FastAPI ML containers?",
        opts: [
          "To ship build compilers in production",
          "To keep the final runtime image small, fast, and secure without build-time artifacts",
          "To disable HTTP health checks",
          "To bypass pytest"
        ],
        correct: 1,
        explain: "Multi-stage builds copy only compiled artifacts/dependencies into a minimal final image."
      }
    ]
  }
];

const RESUME_CHECKLIST_ITEMS = [
  { id: "rc_1", label: "Quantify ML project impact with metrics (e.g., ROC-AUC, F1, latency ms)" },
  { id: "rc_2", label: "Pin 3 end-to-end repositories with clean READMEs and architecture diagrams on GitHub" },
  { id: "rc_3", label: "Deploy at least 2 live demos (Streamlit Cloud / FastAPI) with working links" },
  { id: "rc_4", label: "Include MLOps skills: Docker, GitHub Actions CI, MLflow experiment tracking" },
  { id: "rc_5", label: "Verify 1-page ATS-friendly resume with zero typos and active action verbs" }
];
