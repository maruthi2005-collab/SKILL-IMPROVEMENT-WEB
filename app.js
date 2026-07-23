/* ==========================================================================
   AI/ML ENGINEER TRACKER — APPLICATION ENGINE & DATA
   ========================================================================== */

// 1. COMPLETE 20-WEEK ROADMAP SYLLABUS DATASET
const SYLLABUS_DATA = [
  // PHASE 1: Python + Math (Weeks 1–4)
  {
    phase: 1,
    phaseName: "Phase 1 — Python + Math",
    weekNum: 1,
    badge: "P1 W1",
    title: "Python Basics",
    startDate: "Mon Jul 13, 2026",
    days: [
      {
        id: "w1_d1",
        dayCode: "MON (Jul 13)",
        title: "Python Setup + Variables + Data Types",
        hours: 2.5,
        tags: ["Variables", "Data Types", "W3Schools", "VS Code"],
        study: "Watch Programming with Mosh — Python for Beginners (0:00 to 1:00:00 only). Then freeCodeCamp Python in 4 hours (0:00 to 0:30:00 — variables section only).",
        build: "Complete W3Schools Python Exercises 1-30. Type every line — no copy-paste EVER. Then open VS Code: write script asking user name + age, prints 'Hello [name], in 10 years you will be [age+10]'. Run it.",
        masteryGate: "Write a Python script from memory that takes 2 inputs and prints a calculation. No googling. Fail? Redo W3Schools 1-30.",
        resources: [
          { label: "Mosh: Python Full Course (6h)", url: "https://www.youtube.com/watch?v=_uQrJ0TkZlc" },
          { label: "Mosh: Fast Track (1h)", url: "https://www.youtube.com/watch?v=kqtD5dpn9C8" },
          { label: "W3Schools Python Exercises", url: "https://www.w3schools.com/python/exercise.asp" }
        ]
      },
      {
        id: "w1_d2",
        dayCode: "TUE (Jul 14)",
        title: "Lists + Dictionaries",
        hours: 2.5,
        tags: ["Lists", "Dictionaries", "PyNative"],
        study: "Watch Corey Schafer — Python Lists (full, 22 min). Watch Corey Schafer — Python Dictionaries (full, 22 min).",
        build: "Complete all 15 PyNative List exercises + all 15 Dictionary exercises. Check solution AFTER trying. Build: store 5 student names + marks in a dictionary, loop through, print passed (>40) vs failed.",
        masteryGate: "Can you create, loop through, and modify a dictionary without googling?",
        resources: [
          { label: "Corey Schafer: Python Lists", url: "https://www.youtube.com/watch?v=W8KRzm-HUcc" },
          { label: "Corey Schafer: Dictionaries", url: "https://www.youtube.com/watch?v=daefaLgNkw0" },
          { label: "PyNative List Exercises", url: "https://pynative.com/python-list-exercise-with-solutions/" },
          { label: "PyNative Dictionary Exercises", url: "https://pynative.com/python-dictionary-exercise-with-solutions/" }
        ]
      },
      {
        id: "w1_d3",
        dayCode: "WED (Jul 15)",
        title: "Functions + Loops + Conditionals",
        hours: 2.5,
        tags: ["Functions", "Loops", "PracticePython", "Random"],
        study: "Watch Corey Schafer — Functions (full, 22 min). Watch Corey Schafer — Loops (full, 10 min).",
        build: "Complete PracticePython.org exercises 1-7. Build number guessing game: computer picks random 1-100, user guesses, program hints too high / low / correct using while loop + random module.",
        masteryGate: "Write a function with parameters + return value + called inside a loop — from scratch without looking up.",
        resources: [
          { label: "Corey Schafer: Functions", url: "https://www.youtube.com/watch?v=9Os0o3wzS_I" },
          { label: "Corey Schafer: Loops", url: "https://www.youtube.com/watch?v=6iF8Xb7Z3wQ" },
          { label: "PracticePython Exercises", url: "https://www.practicepython.org/" }
        ]
      },
      {
        id: "w1_d4",
        dayCode: "THU (Jul 16)",
        title: "NumPy — Arrays and Math",
        hours: 2.5,
        tags: ["NumPy", "Arrays", "Broadcasting", "Slicing"],
        study: "Watch freeCodeCamp NumPy Full Tutorial (first hour 0:00 to 1:00:00 ONLY).",
        build: "Complete 101 NumPy Exercises 1-30. Type every answer. Build: NumPy array of 10 student marks, compute mean/max/min/std, find & print all marks above average using NumPy vectorized ops.",
        masteryGate: "Create a NumPy array, slice it, and run vectorized math ops without looking anything up.",
        resources: [
          { label: "freeCodeCamp NumPy (1h)", url: "https://www.youtube.com/watch?v=QUT1VHiLmmI" },
          { label: "101 NumPy Exercises", url: "https://www.machinelearningplus.com/python/101-numpy-exercises-python/" }
        ]
      },
      {
        id: "w1_d5",
        dayCode: "FRI (Jul 17)",
        title: "Pandas + First Real Dataset",
        hours: 2.5,
        tags: ["Pandas", "DataFrames", "Kaggle Learn", "Titanic"],
        study: "Watch Keith Galli Pandas Complete Tutorial (~1 hour total).",
        build: "Complete all 6 Kaggle Learn Pandas lessons. Download Titanic CSV. Write script: load CSV, check shape, find & fill nulls, print top 5 rows, print average age survivors vs non-survivors.",
        masteryGate: "Open blank file. Load CSV. Print shape, column names, null counts, and one groupby result without copy-pasting.",
        resources: [
          { label: "Keith Galli: Pandas Tutorial", url: "https://www.youtube.com/watch?v=vmEHCJofslg" },
          { label: "Kaggle Learn: Pandas", url: "https://www.kaggle.com/learn/pandas" },
          { label: "Kaggle: Titanic Dataset", url: "https://www.kaggle.com/datasets/yasserh/titanic-dataset" }
        ]
      },
      {
        id: "w1_d6",
        dayCode: "SAT (Jul 18)",
        title: "GitHub Setup + Week 1 Project",
        hours: 2.5,
        tags: ["GitHub", "Portfolio", "Project", "Recap"],
        study: "Watch freeCodeCamp Git and GitHub for Beginners (first 30 min).",
        build: "Create GitHub account. Create repo 'ml-journey'. Upload all Week 1 Python files with a clean README. Revisit hardest topic from this week and redo from scratch.",
        masteryGate: "Is your GitHub repo public? Does it have a README? Can you run all Week 1 scripts without errors?",
        resources: [
          { label: "GitHub Free Account", url: "https://github.com/" },
          { label: "freeCodeCamp: Git & GitHub", url: "https://www.youtube.com/watch?v=RGOj5yH7evk" }
        ]
      }
    ]
  },

  {
    phase: 1,
    phaseName: "Phase 1 — Python + Math",
    weekNum: 2,
    badge: "P1 W2",
    title: "Math for ML — Linear Algebra + Calculus + Statistics",
    startDate: "Mon Jul 20, 2026",
    days: [
      {
        id: "w2_d1",
        dayCode: "MON (Jul 20)",
        title: "Vectors + Matrix Multiplication",
        hours: 2.5,
        tags: ["Vectors", "Matrices", "Dot Product", "3Blue1Brown"],
        study: "Watch 3Blue1Brown Essence of Linear Algebra: Ch1 (Vectors), Ch2 (Linear Combinations), Ch4 (Matrix Multiplication). Watch twice if needed.",
        build: "Khan Academy Vectors unit — complete all exercises. Build: vectors [1,2,3] and [4,5,6], dot product manually then np.dot(), verify. Multiply 2x3 matrix by 3x2 manually then np.matmul(). Verify.",
        masteryGate: "Explain dot product geometrically. Do 2x2 matrix multiplication on paper. If no — rewatch Ch4.",
        resources: [
          { label: "3Blue1Brown: Vectors Ch1", url: "https://www.youtube.com/watch?v=fNk_zzaMoSs" },
          { label: "3Blue1Brown: Linear Combinations Ch2", url: "https://www.youtube.com/watch?v=k7RM-ot2NWY" },
          { label: "3Blue1Brown: Matrix Mult Ch4", url: "https://www.youtube.com/watch?v=XkY2DOUCWMU" },
          { label: "Khan Academy: Vectors Unit", url: "https://www.khanacademy.org/math/linear-algebra/vectors-and-spaces" }
        ]
      },
      {
        id: "w2_d2",
        dayCode: "TUE (Jul 21)",
        title: "Derivatives + Chain Rule",
        hours: 2.5,
        tags: ["Derivatives", "Chain Rule", "Calculus", "Backprop Foundation"],
        study: "Watch 3Blue1Brown Calculus: Ch2 (Derivatives) + Ch4 (Chain Rule). Foundation of backpropagation.",
        build: "Khan Academy Basic Derivatives — complete exercise sets. Build: gradient descent to find minimum of f(x) = x^2 + 4x + 4. Start x=10, lr=0.1, 50 steps -> converges to x=-2.",
        masteryGate: "Explain derivative using a car speed analogy. Explain why chain rule matters for deep networks out loud.",
        resources: [
          { label: "3Blue1Brown: Derivatives Ch2", url: "https://www.youtube.com/watch?v=9vKqVkMQHKk" },
          { label: "3Blue1Brown: Chain Rule Ch4", url: "https://www.youtube.com/watch?v=YG15m2VwSjA" },
          { label: "Khan Academy: Derivatives Unit", url: "https://www.khanacademy.org/math/ap-calculus-ab/ab-differentiation-1-new" }
        ]
      },
      {
        id: "w2_d3",
        dayCode: "WED (Jul 22)",
        title: "Gradient Descent + Partial Derivatives",
        hours: 2.5,
        tags: ["Gradient Descent", "Partial Derivatives", "Linear Regression"],
        study: "Watch 3Blue1Brown — Gradient Descent. Watch Khan Academy partial derivatives intro.",
        build: "Complete partial derivatives intro + exercise set. Build: gradient descent for linear regression — generate 50 random points y = 2x + 3 + noise, use GD to find slope and intercept, print every 10 steps, plot converging line.",
        masteryGate: "Explain partial derivative in 3 sentences — why needed in neural networks.",
        resources: [
          { label: "3Blue1Brown: Gradient Descent", url: "https://www.youtube.com/watch?v=IHZwWFHWa-w" },
          { label: "Khan Academy: Partial Derivatives", url: "https://www.khanacademy.org/math/multivariable-calculus/multivariable-derivatives/partial-derivatives/v/partial-derivatives-introduction" }
        ]
      },
      {
        id: "w2_d4",
        dayCode: "THU (Jul 23)",
        title: "Statistics — Mean, Variance, Normal Distribution",
        hours: 2.5,
        tags: ["Statistics", "Variance", "Normal Distribution", "CrashCourse"],
        study: "Watch CrashCourse Statistics: Ep 3 (Mean/Median) + Ep 4 (Variance+Std) + Ep 8 (Normal Distribution).",
        build: "Khan Academy Variance and Std unit — complete all exercises. Build: generate 1000 numbers from normal distribution, compute mean/std/variance manually AND with NumPy, plot histogram, shade area within 1 std (~68%).",
        masteryGate: "Explain standard deviation with a real-world example — not the formula. 'If student marks have std=5, it means...'",
        resources: [
          { label: "CrashCourse Stats #3 — Mean/Median", url: "https://www.youtube.com/watch?v=SzZ6GpcfoQY" },
          { label: "CrashCourse Stats #4 — Variance/Std", url: "https://www.youtube.com/watch?v=R13BD8qKeTg" },
          { label: "CrashCourse Stats #8 — Normal Dist", url: "https://www.youtube.com/watch?v=rzFX5NWojp0" },
          { label: "Khan Academy: Summarizing Data", url: "https://www.khanacademy.org/math/statistics-probability/summarizing-quantitative-data" }
        ]
      },
      {
        id: "w2_d5",
        dayCode: "FRI (Jul 24)",
        title: "Probability + Bayes Theorem",
        hours: 2.5,
        tags: ["Probability", "Bayes Theorem", "3Blue1Brown", "Naive Bayes"],
        study: "Watch 3Blue1Brown — Bayes Theorem (full 15 min — TWICE). Watch StatQuest — Probability Fundamentals.",
        build: "Khan Academy Probability — Basic + Compound + Bayes sections. Build: Naive Bayes spam classifier using Python dicts + probability math. 10 emails (5 spam, 5 not). Given 'win free money now' — compute probability it is spam.",
        masteryGate: "1% disease rate, 99% accurate test, test positive. Actual probability you have disease? Compute it (~50%).",
        resources: [
          { label: "3Blue1Brown: Bayes Theorem", url: "https://www.youtube.com/watch?v=HZGCoVF3YvM" },
          { label: "StatQuest: Probability Fundamentals", url: "https://www.youtube.com/watch?v=uzkc-qNVoOk" },
          { label: "Khan Academy: Probability Unit", url: "https://www.khanacademy.org/math/statistics-probability/probability-library" }
        ]
      },
      {
        id: "w2_d6",
        dayCode: "SAT (Jul 25)",
        title: "Math Week Project — Google Colab Notebook",
        hours: 2.5,
        tags: ["Colab", "Math in Code", "GitHub", "Recap"],
        study: "No new video. Build day.",
        build: "Build Google Colab notebook with 4 sections: 1) Matrix multiplication from scratch + NumPy comparison 2) Gradient descent animated with Matplotlib 3) Normal distribution plot with annotations 4) Bayes theorem calculator. Push to GitHub.",
        masteryGate: "Is your Colab notebook publicly shareable? Do all 4 sections run without errors?",
        resources: [
          { label: "Google Colab", url: "https://colab.research.google.com/" },
          { label: "GitHub: ml-journey repo", url: "https://github.com/" }
        ]
      }
    ]
  },

  {
    phase: 1,
    phaseName: "Phase 1 — Python + Math",
    weekNum: 3,
    badge: "P1 W3",
    title: "Data Visualization + EDA + Feature Engineering",
    startDate: "Mon Jul 27, 2026",
    days: [
      {
        id: "w3_d1",
        dayCode: "MON (Jul 27)",
        title: "Matplotlib — Every Plot You Need",
        hours: 2.5,
        tags: ["Matplotlib", "Bar Chart", "Histogram", "Scatter Plot"],
        study: "Watch Corey Schafer Matplotlib Tutorial Part 1 + Part 2 + Part 3 (~1 hour total).",
        build: "Complete Matplotlib Pyplot Tutorial + Sample Plots — type every plot. On Titanic: 1) Bar chart survivors by gender 2) Histogram age 3) Box plot fare 4) Scatter age vs fare 5) Pie chart passenger classes. Title + axis labels.",
        masteryGate: "Produce bar chart, histogram, scatter plot from memory in under 10 minutes.",
        resources: [
          { label: "Corey Schafer: Matplotlib Part 1", url: "https://www.youtube.com/watch?v=UO98lJQ3QGI" },
          { label: "Matplotlib Official Tutorials", url: "https://matplotlib.org/stable/tutorials/index.html" }
        ]
      },
      {
        id: "w3_d2",
        dayCode: "TUE (Jul 28)",
        title: "Seaborn — Statistical Plots",
        hours: 2.5,
        tags: ["Seaborn", "Heatmap", "Violin Plot", "Pairplot"],
        study: "Watch Derek Banas Seaborn Tutorial (~1 hour total).",
        build: "Complete Seaborn Official Tutorial — Distributions + Categorical + Heatmap. Code along. On Titanic: 1) Correlation heatmap 2) Pairplot for numeric cols 3) Violin plot age by survival 4) Heatmap survival rate by class+gender.",
        masteryGate: "Produce a seaborn heatmap and boxplot on any dataset in under 5 minutes.",
        resources: [
          { label: "Derek Banas: Seaborn Tutorial", url: "https://www.youtube.com/watch?v=6GUZXDef2U0" },
          { label: "Seaborn Official User Guide", url: "https://seaborn.pydata.org/tutorial.html" }
        ]
      },
      {
        id: "w3_d3",
        dayCode: "WED (Jul 29)",
        title: "EDA Framework + Reusable Template",
        hours: 2.5,
        tags: ["EDA", "Feature Engineering", "Krish Naik", "Colab Template"],
        study: "Watch Krish Naik — Complete EDA walkthrough (full). Read Kaggle Student Performance notebook. Watch Krish Naik Feature Engineering (0:00-0:45:00).",
        build: "Build your own EDA template in Google Colab with 4 functions: check_basics(df), check_distributions(df), check_correlations(df), check_categories(df,col). Save this — reuse every week.",
        masteryGate: "Run your EDA template on a brand new CSV and get meaningful output within 3 minutes.",
        resources: [
          { label: "Krish Naik: Complete EDA Walkthrough", url: "https://www.youtube.com/watch?v=fHFas3HQPZQ" },
          { label: "Kaggle: Student Performance EDA", url: "https://www.kaggle.com/code/spscientist/student-performance-in-exams" },
          { label: "Krish Naik: Feature Engineering", url: "https://www.youtube.com/watch?v=6WDFfaYtN6s" }
        ]
      },
      {
        id: "w3_d4",
        dayCode: "THU (Jul 30)",
        title: "Kaggle Learn: Feature Engineering + Data Cleaning",
        hours: 2.5,
        tags: ["Missing Data", "Encoding", "Kaggle Learn", "Imputation"],
        study: "Complete Kaggle Learn Feature Engineering + Data Cleaning all lessons today.",
        build: "On Titanic: 1) Create FamilySize=SibSp+Parch+1 2) Extract title from Name 3) Age buckets 4) Fill missing Age with median per title group 5) LabelEncoder on Sex 6) pd.get_dummies on Embarked 7) Verify zero nulls remain.",
        masteryGate: "Given a dataset with nulls and string cols — can you clean it fully to a numeric DataFrame from memory?",
        resources: [
          { label: "Kaggle Learn: Feature Engineering", url: "https://www.kaggle.com/learn/feature-engineering" },
          { label: "Kaggle Learn: Data Cleaning", url: "https://www.kaggle.com/learn/data-cleaning" }
        ]
      },
      {
        id: "w3_d5",
        dayCode: "FRI (Jul 31)",
        title: "Week 3 Project — House Prices Full EDA",
        hours: 2.5,
        tags: ["EDA Project", "House Prices", "Key Findings", "GitHub"],
        study: "Download House Prices dataset. This is your Week 3 portfolio project.",
        build: "Full EDA on House Prices in Colab: 1) Basics 2) SalePrice distribution + log-transform 3) Top 10 correlated features heatmap 4) Neighborhood analysis 5) Drop cols >30% null 6) Engineer 2 new features 7) Key Findings cell (5 bullet insights). Push to GitHub.",
        masteryGate: "Present notebook's 5 key findings in 3 minutes without reading notes.",
        resources: [
          { label: "Kaggle: House Prices Dataset", url: "https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques/data" },
          { label: "Google Colab", url: "https://colab.research.google.com/" }
        ]
      },
      {
        id: "w3_d6",
        dayCode: "SAT (Aug 01)",
        title: "Matplotlib Polish + Seaborn Advanced",
        hours: 2.5,
        tags: ["Subplots", "Figure Size", "Style", "Polish"],
        study: "Polish and practice day.",
        build: "Take House Prices EDA notebook. Make it professional: fix chart sizes (figsize), add titles, axis labels, color schemes. Make it recruiter-ready. Update GitHub.",
        masteryGate: "Does your House Prices EDA look professional? Would you be proud to show it in an interview?",
        resources: [
          { label: "Matplotlib Gallery", url: "https://matplotlib.org/stable/gallery/index.html" },
          { label: "Seaborn Gallery", url: "https://seaborn.pydata.org/examples/index.html" }
        ]
      }
    ]
  },

  {
    phase: 1,
    phaseName: "Phase 1 — Python + Math",
    weekNum: 4,
    badge: "P1 W4",
    title: "First ML Model — Linear + Logistic Regression + Streamlit Deploy",
    startDate: "Mon Aug 03, 2026",
    days: [
      {
        id: "w4_d1",
        dayCode: "MON (Aug 03)",
        title: "What is ML — Mental Model",
        hours: 2.5,
        tags: ["ML Concepts", "Supervised", "Google ML Crash Course", "StatQuest"],
        study: "Watch 3Blue1Brown Neural Networks Ch1 (19 min). Watch Andrew Ng What is ML (first 30 min). Read Google ML Crash Course Intro + Framing. Watch StatQuest Bias-Variance + Cross Validation.",
        build: "In a notebook, write 5 real-world problems where ML helps. For each: what is the input, what is the output, classification or regression?",
        masteryGate: "Explain supervised, unsupervised, and reinforcement learning with 3 different real examples.",
        resources: [
          { label: "3Blue1Brown: Neural Nets Ch1", url: "https://www.youtube.com/watch?v=aircAruvnKk" },
          { label: "Andrew Ng: What is ML?", url: "https://www.youtube.com/watch?v=PPLop4L2eGk" },
          { label: "Google ML Crash Course: Intro", url: "https://developers.google.com/machine-learning/crash-course/ml-intro" },
          { label: "StatQuest: Bias and Variance", url: "https://www.youtube.com/watch?v=EuBBz3bI-aA" },
          { label: "StatQuest: Cross Validation", url: "https://www.youtube.com/watch?v=fSytzGwwBVw" }
        ]
      },
      {
        id: "w4_d2",
        dayCode: "TUE (Aug 04)",
        title: "Linear Regression from Scratch — Pure NumPy",
        hours: 2.5,
        tags: ["Linear Regression", "Gradient Descent", "MSE", "NumPy"],
        study: "Watch StatQuest — Linear Regression clearly explained. Watch Sentdex — Linear Regression from scratch.",
        build: "Pure NumPy — NO sklearn: 1) Generate 100 points y = 3x + 7 + noise 2) slope=0, intercept=0 3) Compute MSE loss 4) Compute gradients 5) Update loop 1000x 6) Plot final line (slope ~3, intercept ~7). Reproduce with sklearn LinearRegression.",
        masteryGate: "Write linear regression gradient descent from memory. Need to look up gradient formula? Redo.",
        resources: [
          { label: "StatQuest: Linear Regression", url: "https://www.youtube.com/watch?v=nk2XfHFP9mk" },
          { label: "Sentdex: Linear Regression Scratch", url: "https://www.youtube.com/watch?v=VmbA0pi2cRQ" }
        ]
      },
      {
        id: "w4_d3",
        dayCode: "WED (Aug 05)",
        title: "Logistic Regression from Scratch",
        hours: 2.5,
        tags: ["Logistic Regression", "Sigmoid", "Cross-Entropy", "Metrics"],
        study: "Study sigmoid function σ(z) = 1/(1+e^-z), binary cross-entropy loss, decision boundary, confusion matrix, precision, recall, F1-score.",
        build: "Build LogisticRegressionScratch in NumPy: sigmoid, log-loss, gradient updates. Train on binary dataset (Titanic). Compute confusion matrix, precision, recall, F1 manually.",
        masteryGate: "Explain why MSE fails for classification and why sigmoid + log-loss is required. Explain precision vs recall trade-off.",
        resources: [
          { label: "StatQuest: Logistic Regression", url: "https://www.youtube.com/watch?v=yIYKR4sgzI8" },
          { label: "ML-Cheatsheet: Logistic Regression", url: "https://ml-cheatsheet.readthedocs.io/en/latest/logistic_regression.html" }
        ]
      },
      {
        id: "w4_d4",
        dayCode: "THU (Aug 06)",
        title: "Scikit-Learn + ROC-AUC + Kaggle Learn",
        hours: 2.5,
        tags: ["Scikit-learn", "ROC-AUC", "Confusion Matrix", "Kaggle Learn"],
        study: "Read Scikit-learn docs on LinearRegression, LogisticRegression, train_test_split, StandardScaler, roc_auc_score.",
        build: "Complete Kaggle Learn Intro to ML course. Titanic with sklearn: train_test_split → LogisticRegression → predict → classification_report → confusion matrix heatmap → ROC curve + AUC. Try threshold 0.3, 0.5, 0.7. Aim >78% accuracy.",
        masteryGate: "Without notes: when to optimize Precision vs Recall? Give one real-world example for each.",
        resources: [
          { label: "freeCodeCamp: Scikit-learn (40m)", url: "https://www.youtube.com/watch?v=0B5eIE_1vpU" },
          { label: "StatQuest: Confusion Matrix", url: "https://www.youtube.com/watch?v=Kdsp6soqA7o" },
          { label: "StatQuest: ROC and AUC", url: "https://www.youtube.com/watch?v=4jRBRDbJemM" },
          { label: "Scikit-learn Tutorial", url: "https://scikit-learn.org/stable/tutorial/basic/tutorial.html" },
          { label: "Kaggle Learn: Intro to ML", url: "https://www.kaggle.com/learn/intro-to-machine-learning" }
        ]
      },
      {
        id: "w4_d5",
        dayCode: "FRI (Aug 07)",
        title: "Week 4 Project — House Price Predictor + Streamlit Deploy",
        hours: 2.5,
        tags: ["End-to-End", "Streamlit", "Deploy", "GitHub"],
        study: "Read Streamlit getting started documentation and model serialization with joblib/pickle.",
        build: "Build end-to-end House Price Predictor app: 1) Train model on House Prices in Colab 2) Save model as model.pkl 3) Create app.py Streamlit UI with feature sliders 4) Deploy live on Streamlit Community Cloud. Push code to GitHub.",
        masteryGate: "Send your live Streamlit app URL to a friend or mentor and have them test a house prediction live.",
        resources: [
          { label: "Streamlit Get Started", url: "https://docs.streamlit.io/get-started" },
          { label: "Streamlit Cloud Deployment", url: "https://docs.streamlit.io/deploy/streamlit-community-cloud" }
        ]
      },
      {
        id: "w4_d6",
        dayCode: "SAT (Aug 08)",
        title: "Streamlit Polish + Intermediate ML Kaggle",
        hours: 2.5,
        tags: ["Streamlit UI", "Kaggle Learn", "Polish", "Intermediate ML"],
        study: "Complete Kaggle Learn Intermediate Machine Learning lessons (handling missing values, categorical encoders, random forests, pipelines).",
        build: "Polish Streamlit UI: custom header, metrics cards, sidebar inputs, feature importance plot, error handling. Complete Kaggle Intermediate ML exercises.",
        masteryGate: "Is your Streamlit app fully functional with clean UI, zero bugs, and documented on GitHub with a solid README?",
        resources: [
          { label: "Kaggle Learn: Intermediate ML", url: "https://www.kaggle.com/learn/intermediate-machine-learning" },
          { label: "Streamlit Gallery", url: "https://streamlit.io/gallery" }
        ]
      }
    ]
  },

  // PHASE 2: Core ML + NLP (Weeks 5–8)
  {
    phase: 2,
    phaseName: "Phase 2 — Core ML + NLP",
    weekNum: 5,
    badge: "P2 W5",
    title: "Decision Trees + Random Forest + XGBoost",
    startDate: "Mon Aug 10, 2026",
    days: [
      {
        id: "w5_d1",
        dayCode: "MON (Aug 10)",
        title: "Decision Trees Intuition & Mathematics",
        hours: 2.5,
        tags: ["Decision Trees", "Entropy", "Information Gain", "Gini Impurity"],
        study: "Splitting criteria, entropy, information gain, and Gini impurity calculations.",
        build: "Manually calculate entropy and information gain for a simple dataset. Implement a decision tree classifier using scikit-learn on a toy dataset and visualize the tree structure.",
        masteryGate: "What is the key difference between Gini impurity and Information Gain as splitting criteria?",
        resources: [
          { label: "Scikit-learn Documentation", url: "https://scikit-learn.org/" }
        ]
      },
      {
        id: "w5_d2",
        dayCode: "TUE (Aug 11)",
        title: "Random Forests & Ensemble Learning",
        hours: 2.5,
        tags: ["Random Forest", "Bagging", "Bootstrapping", "Ensemble"],
        study: "Bagging (Bootstrap Aggregating), feature randomness, and how random forests reduce variance compared to individual decision trees.",
        build: "Train a RandomForestClassifier on a tabular classification dataset. Tune hyperparameters (n_estimators, max_depth, max_features) using grid search and evaluate performance metrics.",
        masteryGate: "Why does random forest sample both rows (with replacement) and columns for each tree?",
        resources: [
          { label: "Scikit-learn Documentation", url: "https://scikit-learn.org/" }
        ]
      },
      {
        id: "w5_d3",
        dayCode: "WED (Aug 12)",
        title: "Gradient Boosting & XGBoost Fundamentals",
        hours: 2.5,
        tags: ["Gradient Boosting", "XGBoost", "Boosting", "Residuals"],
        study: "Boosting mechanics, sequential error correction (fitting trees to residuals), and XGBoost regularization.",
        build: "Train an XGBoost model on the same dataset. Compare accuracy and training time against Random Forest and Decision Tree models.",
        masteryGate: "How does Gradient Boosting differ fundamentally from Bagging (Random Forest)?",
        resources: [
          { label: "XGBoost Documentation", url: "https://xgboost.readthedocs.io/" }
        ]
      },
      {
        id: "w5_d4",
        dayCode: "THU (Aug 13)",
        title: "Hyperparameter Tuning — GridSearchCV & RandomizedSearchCV",
        hours: 2.5,
        tags: ["GridSearchCV", "RandomizedSearchCV", "Hyperparameter Tuning", "Cross-Validation"],
        study: "Exhaustive vs. randomized search strategies, cross-validation setup, and avoiding data leakage during tuning.",
        build: "Set up a RandomizedSearchCV pipeline for an XGBoost model tuning learning rate, max depth, and subsample ratio with 5-fold cross-validation.",
        masteryGate: "Why is RandomizedSearchCV preferred over GridSearchCV when tuning a large number of hyperparameters?",
        resources: [
          { label: "Scikit-learn Documentation", url: "https://scikit-learn.org/" }
        ]
      },
      {
        id: "w5_d5",
        dayCode: "FRI (Aug 14)",
        title: "Week 5 Project — End-to-End Tabular Classification Pipeline",
        hours: 2.5,
        tags: ["ML Pipeline", "Model Evaluation", "Classification", "GitHub"],
        study: "End-to-end model pipeline construction, metric evaluation (ROC-AUC, Precision-Recall), and code organization.",
        build: "Build a complete classification pipeline from raw data ingestion to final model evaluation using Random Forest and XGBoost. Save the best model using joblib and push project to GitHub with README.md.",
        masteryGate: "Can you load your saved model artifact in a fresh script and output accurate predictions?",
        resources: [
          { label: "GitHub", url: "https://github.com/" }
        ]
      },
      {
        id: "w5_d6",
        dayCode: "SAT (Aug 15)",
        title: "Apply 10 Jobs + LeetCode Easy",
        hours: 2.5,
        tags: ["Applications", "LeetCode", "Tracking Sheet", "Consistency"],
        study: "Job application momentum and data structures practice.",
        build: "Apply to 10 ML/AI roles. Solve 3 LeetCode Easy problems. Update your job application tracking sheet.",
        masteryGate: "10 applications logged? Tracking sheet up to date?",
        resources: [
          { label: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/" },
          { label: "Naukri", url: "https://www.naukri.com/" },
          { label: "LeetCode", url: "https://leetcode.com/" }
        ]
      }
    ]
  },

  {
    phase: 2,
    phaseName: "Phase 2 — Core ML + NLP",
    weekNum: 6,
    badge: "P2 W6",
    title: "Unsupervised Learning + NLP Basics",
    startDate: "Mon Aug 17, 2026",
    days: [
      {
        id: "w6_d1",
        dayCode: "MON (Aug 17)",
        title: "K-Means Clustering & Dimensionality Reduction (PCA)",
        hours: 2.5,
        tags: ["K-Means", "PCA", "Unsupervised Learning", "Elbow Method"],
        study: "Centroid-based clustering, the elbow method for optimal K, and Principal Component Analysis for dimensionality reduction.",
        build: "Apply K-Means clustering to customer segmentation dataset. Use PCA to reduce high-dimensional data down to 2 dimensions and visualize clusters using Matplotlib/Seaborn.",
        masteryGate: "How do you determine the optimal number of clusters using the Elbow Method?",
        resources: [
          { label: "Scikit-learn Documentation", url: "https://scikit-learn.org/" }
        ]
      },
      {
        id: "w6_d2",
        dayCode: "TUE (Aug 18)",
        title: "Text Preprocessing — Tokenization, Stemming, Lemmatization",
        hours: 2.5,
        tags: ["NLP", "Tokenization", "Stemming", "Lemmatization", "NLTK"],
        study: "Text cleaning, lowercasing, punctuation removal, stop-word filtering, stemming, and lemmatization using nltk or spaCy.",
        build: "Write a text preprocessing pipeline in Python that takes raw customer reviews and cleans, tokenizes, and lemmatizes the text efficiently.",
        masteryGate: "What is the primary difference between stemming and lemmatization?",
        resources: [
          { label: "NLTK Documentation", url: "https://www.nltk.org/" }
        ]
      },
      {
        id: "w6_d3",
        dayCode: "WED (Aug 19)",
        title: "Feature Extraction — Bag of Words & TF-IDF",
        hours: 2.5,
        tags: ["TF-IDF", "Bag of Words", "Text Vectorization", "CountVectorizer"],
        study: "Converting text into numerical representations using CountVectorizer and Term Frequency-Inverse Document Frequency (TF-IDF).",
        build: "Apply CountVectorizer and TfidfVectorizer to a text corpus. Inspect feature matrices and analyze top scoring words across documents.",
        masteryGate: "Why is TF-IDF generally preferred over raw Bag of Words (CountVectorizer) when evaluating term importance?",
        resources: [
          { label: "Scikit-learn Documentation", url: "https://scikit-learn.org/" }
        ]
      },
      {
        id: "w6_d4",
        dayCode: "THU (Aug 20)",
        title: "Traditional Text Classification — Spam Detection or Sentiment Analysis",
        hours: 2.5,
        tags: ["Text Classification", "Naive Bayes", "Logistic Regression", "NLP"],
        study: "Combining TF-IDF vectorization with traditional ML classifiers (Naive Bayes, Logistic Regression) for text classification tasks.",
        build: "Build a sentiment analysis classifier using TF-IDF + Logistic Regression on a movie review dataset. Evaluate accuracy, precision, recall, and F1-score.",
        masteryGate: "Why is Naive Bayes historically effective as a baseline model for text classification?",
        resources: [
          { label: "Scikit-learn Documentation", url: "https://scikit-learn.org/" }
        ]
      },
      {
        id: "w6_d5",
        dayCode: "FRI (Aug 21)",
        title: "Week 6 Project — NLP Sentiment Analysis Web App Deployed",
        hours: 2.5,
        tags: ["NLP Project", "Streamlit", "Sentiment Analysis", "Deployment"],
        study: "Model serialization for NLP pipelines, Streamlit app integration, and cloud deployment.",
        build: "Save your trained TF-IDF vectorizer and classifier using joblib. Build a Streamlit web app where users type text and receive real-time sentiment predictions. Deploy to Streamlit Cloud and push code to GitHub.",
        masteryGate: "Can users visit your live Streamlit link and test custom text sentiment analysis instantly?",
        resources: [
          { label: "Streamlit Cloud", url: "https://streamlit.io/cloud" },
          { label: "GitHub", url: "https://github.com/" }
        ]
      },
      {
        id: "w6_d6",
        dayCode: "SAT (Aug 22)",
        title: "Apply 10 More Jobs + LeetCode",
        hours: 2.5,
        tags: ["Applications", "LeetCode", "Tracking Sheet", "Consistency"],
        study: "Maintaining job application pipeline flow and problem-solving practice.",
        build: "Apply to 10 more roles. Complete 2 LeetCode Easy string/array problems. Update tracking sheet.",
        masteryGate: "Applications count updated? Tracking sheet active?",
        resources: [
          { label: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/" },
          { label: "Naukri", url: "https://www.naukri.com/" },
          { label: "LeetCode", url: "https://leetcode.com/" }
        ]
      }
    ]
  },

  {
    phase: 2,
    phaseName: "Phase 2 — Core ML + NLP",
    weekNum: 7,
    badge: "P2 W7",
    title: "ML Capstone — End-to-End Production Project",
    startDate: "Mon Aug 24, 2026",
    days: [
      {
        id: "w7_d1",
        dayCode: "MON (Aug 24)",
        title: "Project Planning + MLflow Setup",
        hours: 2.5,
        tags: ["MLflow", "Project Plan", "Capstone", "Experiment Tracking"],
        study: "Defining problem statements, selecting evaluation metrics, structuring end-to-end ML projects, and setting up MLflow tracking.",
        build: "Choose a capstone dataset (Loan Prediction, Customer Churn, or Fraud Detection). Write a 1-page project plan. Initialize local MLflow server (mlflow ui) and log a dummy experiment.",
        masteryGate: "Can you articulate your capstone problem definition and target metrics clearly in 2 minutes?",
        resources: [
          { label: "MLflow Documentation", url: "https://mlflow.org/docs/latest/" },
          { label: "Kaggle Datasets", url: "https://www.kaggle.com/datasets" }
        ]
      },
      {
        id: "w7_d2",
        dayCode: "TUE (Aug 25)",
        title: "Capstone: EDA + Feature Engineering",
        hours: 2.5,
        tags: ["EDA", "SMOTE", "Imbalanced Data", "Feature Engineering"],
        study: "Handling imbalanced datasets using SMOTE, advanced feature engineering, and logging artifacts/parameters to MLflow.",
        build: "Perform thorough EDA, engineer at least 3 novel features, handle class imbalance via SMOTE, and log findings/parameters to MLflow.",
        masteryGate: "What is the critical danger of applying SMOTE before performing the train/test split?",
        resources: [
          { label: "imbalanced-learn Documentation", url: "https://imbalanced-learn.org/" }
        ]
      },
      {
        id: "w7_d3",
        dayCode: "WED (Aug 26)",
        title: "Capstone: Train 3 Models + MLflow Comparison",
        hours: 2.5,
        tags: ["MLflow Runs", "Model Comparison", "XGBoost", "Logging"],
        study: "Systematic model experimentation, logging hyperparameters and metrics, and comparing runs inside the MLflow UI.",
        build: "Train 3 distinct models (LogisticRegression, RandomForest, XGBoost). Log parameters, metrics, and confusion matrix artifacts for each run to MLflow. Compare runs side-by-side.",
        masteryGate: "Can you open the MLflow UI and demonstrate side-by-side metric comparison for all 3 models?",
        resources: [
          { label: "MLflow Documentation", url: "https://mlflow.org/docs/latest/" }
        ]
      },
      {
        id: "w7_d4",
        dayCode: "THU (Aug 27)",
        title: "Capstone: Tuning + Pipeline + Save Model",
        hours: 2.5,
        tags: ["sklearn Pipeline", "joblib", "Model Saving", "Best Model"],
        study: "Wrapping preprocessing and modeling steps into a Scikit-learn Pipeline, hyperparameter optimization, and robust model serialization.",
        build: "Wrap your best model into an sklearn Pipeline. Perform hyperparameter tuning via RandomizedSearchCV, execute 5-fold cross-validation, and save model artifact via joblib.dump. Verify loading in fresh script.",
        masteryGate: "Can you load your saved model in an isolated script and successfully generate predictions?",
        resources: [
          { label: "Scikit-learn Pipelines", url: "https://scikit-learn.org/stable/modules/pipeline.html" },
          { label: "Joblib Documentation", url: "https://joblib.readthedocs.io/" }
        ]
      },
      {
        id: "w7_d5",
        dayCode: "FRI (Aug 28)",
        title: "Capstone: Streamlit App + GitHub Polish",
        hours: 2.5,
        tags: ["Streamlit", "Portfolio", "GitHub README", "Live Deploy"],
        study: "Writing world-class README documentation, structuring repository files (data/, notebooks/, app.py), and deploying to Streamlit Cloud.",
        build: "Build interactive Streamlit app allowing users to input feature values and view real-time model predictions and probabilities. Deploy live to Streamlit Cloud and push code with README to GitHub.",
        masteryGate: "Is your project deployed live with a professional README detailing architecture, results, and quickstart instructions?",
        resources: [
          { label: "Streamlit Cloud", url: "https://streamlit.io/cloud" },
          { label: "GitHub", url: "https://github.com/" }
        ]
      },
      {
        id: "w7_d6",
        dayCode: "SAT (Aug 29)",
        title: "Capstone Polish + Kaggle Submission",
        hours: 2.5,
        tags: ["Kaggle Submission", "Leaderboard", "Competition", "Polish"],
        study: "Participating in Kaggle competitions, leaderboard analysis, and iterative model refinement.",
        build: "Generate predictions from your capstone model and submit them to the corresponding Kaggle competition leaderboard. Analyze your score and iterate on feature engineering to improve performance.",
        masteryGate: "Successfully submitted predictions to Kaggle and recorded your leaderboard ranking?",
        resources: [
          { label: "Kaggle Competitions", url: "https://www.kaggle.com/competitions" }
        ]
      }
    ]
  },

  {
    phase: 2,
    phaseName: "Phase 2 — Core ML + NLP",
    weekNum: 8,
    badge: "P2 W8",
    title: "SQL + LeetCode + Resume + First 20 Applications",
    startDate: "Mon Aug 31, 2026",
    days: [
      {
        id: "w8_d1",
        dayCode: "MON (Aug 31)",
        title: "SQL for ML Interviews",
        hours: 2.5,
        tags: ["SQL", "SELECT", "JOIN", "Window Functions"],
        study: "Complex querying, subqueries, JOIN operations, aggregations (GROUP BY, HAVING), and window functions (ROW_NUMBER, RANK, LAG).",
        build: "Complete SQLZoo tutorials 1–5. Solve 10 Easy database problems on LeetCode focusing on joins and aggregations.",
        masteryGate: "Given a users table and an orders table, can you write a query from memory to find top 5 users by total order value?",
        resources: [
          { label: "SQLZoo Tutorials", url: "https://sqlzoo.net/" },
          { label: "Mode SQL Tutorial", url: "https://mode.com/sql-tutorial/" },
          { label: "LeetCode Database Problems", url: "https://leetcode.com/problemset/database/" }
        ]
      },
      {
        id: "w8_d2",
        dayCode: "TUE (Sep 01)",
        title: "20 Core ML Interview Questions",
        hours: 2.5,
        tags: ["Interview Prep", "ML Theory", "Bias-Variance", "L1 vs L2"],
        study: "Core machine learning theoretical concepts tested in interviews (gradient descent, bias-variance tradeoff, regularization, evaluation metrics).",
        build: "Practice answering 20 core ML interview questions out loud (gradient descent, overfitting fixes, L1 vs L2, precision vs recall). Record yourself answering project walkthrough and review.",
        masteryGate: "Can you explain all 20 theoretical concepts concisely in under 2 minutes each?",
        resources: [
          { label: "codebasics ML Interview Playlist", url: "https://www.youtube.com/playlist?list=PLeo1K3hjS3uvCeTYTeyfe0-rN5r8zn9rw" }
        ]
      },
      {
        id: "w8_d3",
        dayCode: "WED (Sep 02)",
        title: "LeetCode DSA Prep",
        hours: 2.5,
        tags: ["LeetCode", "Arrays", "Hashmaps", "Binary Search"],
        study: "Fundamental data structures and algorithms (arrays, hash maps, two pointers, binary search).",
        build: "Solve 15 LeetCode Easy problems from memory (Two Sum, Valid Anagram, Binary Search, Reverse Linked List, Climbing Stairs).",
        masteryGate: "Can you solve 'Two Sum' and 'Binary Search' cleanly from memory in under 10 minutes each?",
        resources: [
          { label: "LeetCode Explore Learn", url: "https://leetcode.com/explore/learn/" },
          { label: "LeetCode: Two Sum", url: "https://leetcode.com/problems/two-sum/" },
          { label: "LeetCode: Binary Search", url: "https://leetcode.com/problems/binary-search/" }
        ]
      },
      {
        id: "w8_d4",
        dayCode: "THU (Sep 03)",
        title: "Resume Building on Overleaf",
        hours: 2.5,
        tags: ["Resume", "Overleaf", "Metrics", "One Page"],
        study: "Technical resume formatting, professional layout design, and metric-driven impact statements.",
        build: "Build your 1-page technical resume on Overleaf using Jake's template. Ensure every project bullet includes a concrete metric (accuracy, deployment URL, speedup). Include GitHub and LinkedIn profiles.",
        masteryGate: "Does every project bullet contain a quantifiable metric? Is your resume strictly one page?",
        resources: [
          { label: "Overleaf Jake's Resume Template", url: "https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs" },
          { label: "Exponent ML Resume Guide", url: "https://www.tryexponent.com/guides/resume" }
        ]
      },
      {
        id: "w8_d5",
        dayCode: "FRI (Sep 04)",
        title: "LinkedIn + Apply to First 20 Jobs",
        hours: 2.5,
        tags: ["LinkedIn", "Job Applications", "Tracking Sheet", "Cold Outreach"],
        study: "Professional branding on LinkedIn, job search optimization across multiple platforms, and application tracking.",
        build: "Optimize LinkedIn headline for AI/ML roles. Apply to 20 entry-level ML/AI roles across LinkedIn, Naukri, and Instahyre. Customize 2 lines per application using job keywords. Set up master tracking sheet.",
        masteryGate: "Have you successfully submitted your first 20 applications and initialized your tracking sheet?",
        resources: [
          { label: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/" },
          { label: "Instahyre", url: "https://www.instahyre.com/" },
          { label: "Naukri", url: "https://www.naukri.com/" },
          { label: "Wellfound", url: "https://wellfound.com/" }
        ]
      },
      {
        id: "w8_d6",
        dayCode: "SAT (Sep 05)",
        title: "sklearn Advanced — ColumnTransformer + Pipelines",
        hours: 2.5,
        tags: ["ColumnTransformer", "Pipeline", "Preprocessing", "Advanced sklearn"],
        study: "Advanced Scikit-learn preprocessing workflows using ColumnTransformer to handle mixed numerical and categorical features seamlessly.",
        build: "Build an advanced sklearn Pipeline incorporating ColumnTransformer (scaling numerical columns, one-hot encoding categorical columns). Apply to tabular dataset so raw data goes straight to .predict(). Push to GitHub.",
        masteryGate: "Can you write an end-to-end ColumnTransformer and Pipeline configuration from memory in under 15 minutes?",
        resources: [
          { label: "Scikit-learn ColumnTransformer Docs", url: "https://scikit-learn.org/stable/modules/compose.html" }
        ]
      }
    ]
  },

  // PHASE 3: Deep Learning (Weeks 9–12)
  {
    phase: 3,
    phaseName: "Phase 3 — Deep Learning",
    weekNum: 9,
    badge: "P3 W9",
    title: "Neural Networks from Scratch — Pure NumPy",
    startDate: "Mon Sep 07, 2026",
    days: [
      {
        id: "w9_d1",
        dayCode: "MON (Sep 07)",
        title: "Perceptron & Biological Neurons",
        hours: 2.5,
        tags: ["Perceptron", "Linear Combination", "Bias"],
        study: "Read Deep Learning Book Chapter 6 — Deep Feedforward Networks.",
        build: "Implement single Perceptron class in Python with fit() and predict() for AND/OR logic gates.",
        masteryGate: "Explain why single perceptron fails on XOR non-linear decision boundary.",
        resources: [
          { label: "Deep Learning Book", url: "https://www.deeplearningbook.org/" }
        ]
      },
      {
        id: "w9_d2",
        dayCode: "TUE (Sep 08)",
        title: "Activation Functions (ReLU, Sigmoid, Softmax)",
        hours: 2.5,
        tags: ["Activation Functions", "Non-linearity"],
        study: "Study CS231n notes on neural network activation functions.",
        build: "Write Python functions and derivatives for Sigmoid, ReLU, LeakyReLU, and Softmax.",
        masteryGate: "Explain vanishing gradient problem in deep Sigmoid networks.",
        resources: [
          { label: "CS231n Notes", url: "https://cs231n.github.io/" }
        ]
      },
      {
        id: "w9_d3",
        dayCode: "WED (Sep 09)",
        title: "Forward Pass & Matrix Operations",
        hours: 2.5,
        tags: ["Forward Pass", "Matrix Multiplication"],
        study: "Watch 3Blue1Brown Neural Networks series.",
        build: "Write multi-layer forward pass Z = W*X + b, A = activation(Z) in pure NumPy.",
        masteryGate: "Verify tensor dimensions across 3-layer neural network.",
        resources: [
          { label: "3Blue1Brown Neural Net", url: "https://www.3blue1brown.com/topics/neural-networks" }
        ]
      },
      {
        id: "w9_d4",
        dayCode: "THU (Sep 10)",
        title: "Backpropagation & Chain Rule",
        hours: 2.5,
        tags: ["Backpropagation", "Gradients", "Chain Rule"],
        study: "Study calculus chain rule derivation for multi-layer backprop.",
        build: "Derive and write backpropagation weight gradient updates dW and db.",
        masteryGate: "Compute backprop gradients manually for 2-layer network on paper.",
        resources: [
          { label: "Calculus for ML", url: "https://khanacademy.org/" }
        ]
      },
      {
        id: "w9_d5",
        dayCode: "FRI (Sep 11)",
        title: "Optimization Algorithms (SGD, Momentum, Adam)",
        hours: 2.5,
        tags: ["Adam", "SGD", "Learning Rate"],
        study: "Read Distill.pub interactive optimization visualizations.",
        build: "Code SGD with Momentum and Adam optimizer state update equations in Python.",
        masteryGate: "Explain how Adam combines momentum (1st moment) and RMSProp (2nd moment).",
        resources: [
          { label: "Distill Optimization", url: "https://distill.pub/" }
        ]
      },
      {
        id: "w9_d6",
        dayCode: "SAT (Sep 12)",
        title: "Building Full Neural Network in Pure NumPy",
        hours: 2.5,
        tags: ["NumPy", "Neural Net Scratch"],
        study: "Review full NumPy neural net architecture.",
        build: "Build NeuralNetwork class from scratch in pure NumPy, train on MNIST digits, achieve > 92% accuracy.",
        masteryGate: "0 external ML frameworks used — pure NumPy only!",
        resources: [
          { label: "NumPy Tutorials", url: "https://numpy.org/numpydoc/" }
        ]
      }
    ]
  },

  {
    phase: 3,
    phaseName: "Phase 3 — Deep Learning",
    weekNum: 10,
    badge: "P3 W10",
    title: "PyTorch — The Industry Standard Framework",
    startDate: "Mon Sep 14, 2026",
    days: [
      {
        id: "w10_d1",
        dayCode: "MON (Sep 14)",
        title: "PyTorch Tensors & GPU Autograd",
        hours: 2.5,
        tags: ["PyTorch", "Tensors", "Autograd", "CUDA"],
        study: "Watch PyTorch Official Beginner Tutorials.",
        build: "Create PyTorch tensors, move to GPU (`device='cuda'`), compute gradients using tensor.backward().",
        masteryGate: "Inspect tensor.grad and explain tensor.detach().",
        resources: [
          { label: "PyTorch Tutorials", url: "https://pytorch.org/tutorials/" }
        ]
      },
      {
        id: "w10_d2",
        dayCode: "TUE (Sep 15)",
        title: "Building Models with nn.Module",
        hours: 2.5,
        tags: ["PyTorch", "nn.Module", "Linear Layers"],
        study: "Study PyTorch nn.Module architecture & forward method.",
        build: "Define custom neural network class inheriting from nn.Module with nn.Linear, nn.ReLU, nn.Dropout.",
        masteryGate: "Instantiate model, pass dummy tensor batch, print output shape.",
        resources: [
          { label: "PyTorch Docs", url: "https://pytorch.org/docs/stable/index.html" }
        ]
      },
      {
        id: "w10_d3",
        dayCode: "WED (Sep 16)",
        title: "Custom Dataset & DataLoader Pipelines",
        hours: 2.5,
        tags: ["Dataset", "DataLoader", "Batching"],
        study: "Study PyTorch torch.utils.data.Dataset & DataLoader.",
        build: "Write custom Dataset class implementing __len__ and __getitem__ methods.",
        masteryGate: "Iterate through batch DataLoader with shuffle=True.",
        resources: [
          { label: "PyTorch Data Tutorial", url: "https://pytorch.org/tutorials/beginner/basics/data_tutorial.html" }
        ]
      },
      {
        id: "w10_d4",
        dayCode: "THU (Sep 17)",
        title: "Training Loop & Validation Loss",
        hours: 2.5,
        tags: ["Training Loop", "Loss Functions", "Epochs"],
        study: "Study PyTorch model training loop pattern (zero_grad, backward, step).",
        build: "Write complete training & evaluation loops with model.train() and model.eval() modes.",
        masteryGate: "Track and plot training loss vs validation loss across epochs.",
        resources: [
          { label: "PyTorch Training Loop", url: "https://pytorch.org/" }
        ]
      },
      {
        id: "w10_d5",
        dayCode: "FRI (Sep 18)",
        title: "Hyperparameter Tuning & Schedulers",
        hours: 2.5,
        tags: ["LRScheduler", "TensorBoard", "W&B"],
        study: "Read Weights & Biases (W&B) experiment tracking guide.",
        build: "Integrate torch.optim.lr_scheduler.CosineAnnealingLR and log metrics to W&B / TensorBoard.",
        masteryGate: "Analyze learning rate schedule impact on validation loss convergence.",
        resources: [
          { label: "Weights & Biases", url: "https://wandb.ai/" }
        ]
      },
      {
        id: "w10_d6",
        dayCode: "SAT (Sep 19)",
        title: "PyTorch Classifier Project",
        hours: 2.5,
        tags: ["PyTorch Project", "Classifier"],
        study: "Review PyTorch GitHub official project examples.",
        build: "Train PyTorch model on custom image/text dataset, achieve target accuracy, save checkpoint with torch.save().",
        masteryGate: "Load saved state_dict checkpoint and run inference.",
        resources: [
          { label: "PyTorch Examples", url: "https://github.com/pytorch/examples" }
        ]
      }
    ]
  },

  {
    phase: 3,
    phaseName: "Phase 3 — Deep Learning",
    weekNum: 11,
    badge: "P3 W11",
    title: "CNNs + Transfer Learning — Computer Vision",
    startDate: "Mon Sep 21, 2026",
    days: [
      {
        id: "w11_d1",
        dayCode: "MON (Sep 21)",
        title: "Convolutions, Kernels & Pooling Layers",
        hours: 2.5,
        tags: ["CNN", "Conv2D", "MaxPool", "Stride"],
        study: "Study CS231n Convolutional Neural Networks guide.",
        build: "Build basic CNN in PyTorch using nn.Conv2d, nn.MaxPool2d, and calculate output spatial dimensions.",
        masteryGate: "Calculate feature map size: (W - F + 2P)/S + 1.",
        resources: [
          { label: "CS231n CNNs", url: "https://cs231n.github.io/convolutional-networks/" }
        ]
      },
      {
        id: "w11_d2",
        dayCode: "TUE (Sep 22)",
        title: "Classic CNN Architectures (ResNet, VGG)",
        hours: 2.5,
        tags: ["ResNet", "Residual Connections", "Architectures"],
        study: "Read Deep Residual Learning (ResNet) paper & Torchvision models documentation.",
        build: "Instantiate torchvision.models.resnet18(weights=ResNet18_Weights.DEFAULT), inspect layer graph.",
        masteryGate: "Explain skip connections fixing vanishing gradients in deep ResNet.",
        resources: [
          { label: "Torchvision Models", url: "https://pytorch.org/vision/stable/models.html" }
        ]
      },
      {
        id: "w11_d3",
        dayCode: "WED (Sep 23)",
        title: "Transfer Learning & Fine-Tuning",
        hours: 2.5,
        tags: ["Transfer Learning", "Feature Extractor"],
        study: "Study PyTorch Transfer Learning Tutorial.",
        build: "Freeze backbone features (`param.requires_grad = False`), replace final fc layer, train on custom dataset.",
        masteryGate: "Fine-tune pretrained ResNet to > 90% accuracy with small dataset.",
        resources: [
          { label: "PyTorch Transfer Learning", url: "https://pytorch.org/tutorials/beginner/transfer_learning_tutorial.html" }
        ]
      },
      {
        id: "w11_d4",
        dayCode: "THU (Sep 24)",
        title: "Data Augmentation Techniques",
        hours: 2.5,
        tags: ["Data Augmentation", "Albumentations"],
        study: "Study Albumentations image augmentation library.",
        build: "Apply random rotations, flips, color jitter, and cutouts to training dataset pipeline.",
        masteryGate: "Show reduced validation overfitting after adding data augmentations.",
        resources: [
          { label: "Albumentations Docs", url: "https://albumentations.ai/" }
        ]
      },
      {
        id: "w11_d5",
        dayCode: "FRI (Sep 25)",
        title: "Computer Vision Capstone App",
        hours: 2.5,
        tags: ["Computer Vision", "OpenCV", "Streamlit"],
        study: "Study OpenCV image processing & Streamlit file uploader.",
        build: "Build Streamlit app allowing user image upload, run PyTorch vision model, display predicted class & confidence.",
        masteryGate: "Test model predictions on real web photos.",
        resources: [
          { label: "OpenCV Documentation", url: "https://docs.opencv.org/" }
        ]
      },
      {
        id: "w11_d6",
        dayCode: "SAT (Sep 26)",
        title: "Model Export (ONNX) & Speed Optimization",
        hours: 2.5,
        tags: ["ONNX", "TensorRT", "Model Export"],
        study: "Read ONNX Runtime guide for PyTorch export.",
        build: "Export PyTorch vision model to `.onnx` format and run inference via ONNX Runtime.",
        masteryGate: "Benchmark inference speedup: PyTorch GPU vs ONNX Runtime.",
        resources: [
          { label: "ONNX Runtime", url: "https://onnxruntime.ai/" }
        ]
      }
    ]
  },

  {
    phase: 3,
    phaseName: "Phase 3 — Deep Learning",
    weekNum: 12,
    badge: "P3 W12",
    title: "Transformers + Hugging Face + Build GPT from Scratch",
    startDate: "Mon Sep 28, 2026",
    days: [
      {
        id: "w12_d1",
        dayCode: "MON (Sep 28)",
        title: "Attention Mechanism — Deep Understanding",
        hours: 2.5,
        tags: ["Attention", "Self-Attention", "QKV", "Transformers"],
        study: "Master the mechanics of self-attention, Query, Key, and Value matrices, and why attention outperforms traditional recurrent architectures.",
        build: "Write a 300-word explanation covering: What is self-attention? What are Q, K, and V? Why is attention better than RNNs?",
        masteryGate: "Explain self-attention using a simple human analogy first, then map it to QKV mechanics naturally.",
        resources: [
          { label: "Yannic Kilcher: Attention is All You Need", url: "https://www.youtube.com/watch?v=iDulhoQ2pro" },
          { label: "3Blue1Brown: Transformers, the tech behind LLMs", url: "https://www.youtube.com/watch?v=wjZofJX0v4M" },
          { label: "Jay Alammar: Illustrated Transformer", url: "https://jalammar.github.io/illustrated-transformer/" }
        ]
      },
      {
        id: "w12_d2",
        dayCode: "TUE (Sep 29)",
        title: "Hugging Face Basics — 4 Pipelines",
        hours: 2.5,
        tags: ["Hugging Face", "pipeline()", "BERT", "Sentiment Analysis"],
        study: "Explore the Hugging Face ecosystem, model hubs, and the transformers library.",
        build: "Run `pip install transformers datasets`. Code all 4 core pipelines: 1) sentiment-analysis 2) text-generation with GPT-2 3) Named Entity Recognition (ner) with grouped_entities=True 4) question-answering. Test them on custom inputs.",
        masteryGate: "Can you use 4 different Hugging Face pipelines from memory in under 10 minutes?",
        resources: [
          { label: "Welcome to the Hugging Face Course", url: "https://www.youtube.com/watch?v=00GKzGyWFEs" },
          { label: "Hugging Face: NLP Course Chapter 1", url: "https://huggingface.co/learn/nlp-course/chapter1/1" }
        ]
      },
      {
        id: "w12_d3",
        dayCode: "WED (Sep 30)",
        title: "Fine-tune DistilBERT on Custom Dataset",
        hours: 2.5,
        tags: ["DistilBERT", "Fine-Tuning", "AG News", "Trainer API"],
        study: "Preparing custom text datasets, tokenization batching, and utilizing the Hugging Face Trainer API for fine-tuning encoder models.",
        build: "Fine-tune `distilbert-base-uncased` on the AG News dataset: load dataset via `load_dataset('ag_news')`, tokenize with `AutoTokenizer.from_pretrained('distilbert-base-uncased')`, set up `AutoModelForSequenceClassification`, and use the `Trainer` + `TrainingArguments` API. Train for 3 epochs aiming for >90% accuracy.",
        masteryGate: "Explain what tokenization does in BERT. Why can't you just split text by spaces?",
        resources: [
          { label: "HuggingFace Crash Course by Patrick Loeber", url: "https://www.youtube.com/watch?v=GSt00_-0ncQ" },
          { label: "HF NLP Course Chapter 3 — Fine-tuning", url: "https://huggingface.co/learn/nlp-course/chapter3/1" },
          { label: "Hugging Face: AG News dataset", url: "https://huggingface.co/datasets/ag_news" }
        ]
      },
      {
        id: "w12_d4",
        dayCode: "THU (Oct 01)",
        title: "Push Model to Hugging Face Hub + Gradio Demo",
        hours: 2.5,
        tags: ["HF Hub", "Model Sharing", "Gradio", "Public Model"],
        study: "Model sharing on the Hugging Face Hub and building interactive web demos using Gradio.",
        build: "1) Create a free account on Hugging Face. 2) Push your fine-tuned model and tokenizer from yesterday using `model.push_to_hub('your-username/news-classifier')` and `tokenizer.push_to_hub('your-username/news-classifier')`. 3) Build an interactive web demo using Gradio and deploy it to Hugging Face Spaces. 4) Add your live Hugging Face model link to your LinkedIn profile and GitHub README.",
        masteryGate: "Is your model live on the Hugging Face Hub? Can you share the public URL and have someone else test your model?",
        resources: [
          { label: "Managing a repo on the Model Hub", url: "https://www.youtube.com/watch?v=rkCly_cbMBk" },
          { label: "HF Hub Documentation", url: "https://huggingface.co/docs/hub/index" },
          { label: "Hugging Face", url: "https://huggingface.co/" }
        ]
      },
      {
        id: "w12_d5",
        dayCode: "FRI (Oct 02)",
        title: "Andrej Karpathy — Build GPT from Scratch (FULL VIDEO)",
        hours: 2.5,
        tags: ["GPT from Scratch", "Karpathy", "Self-Attention Code", "Transformer Block"],
        study: "Andrej Karpathy's legendary 'Let's build GPT: from scratch, in code, spelled out' tutorial, implementing causal self-attention, layer normalization, and decoder blocks.",
        build: "Code along with Karpathy's video from an empty file to a fully trained character-level GPT model on Tiny Shakespeare. Implement token embeddings, positional embeddings, multi-head causal self-attention, feed-forward layers, residual skip connections, layer normalization, and the training loop. Push your completed script to GitHub.",
        masteryGate: "Can you explain how Query, Key, and Value vectors interact via matrix multiplication and masked softmax inside a self-attention head?",
        resources: [
          { label: "Andrej Karpathy: Let's build GPT from scratch — FULL 1hr 56min", url: "https://www.youtube.com/watch?v=kCc8FmEb1nY" },
          { label: "GitHub", url: "https://github.com/" }
        ]
      },
      {
        id: "w12_d6",
        dayCode: "SAT (Oct 03)",
        title: "Apply 10 More + HF Model Polish",
        hours: 2.5,
        tags: ["Applications", "HF Hub", "Gradio", "Portfolio"],
        study: "Job application pipeline maintenance and portfolio refinement.",
        build: "Apply to 10 more ML/AI roles (bringing your total to 60+). Clean up your Hugging Face profile, ensuring your fine-tuned model and Gradio app have a polished README and proper model card.",
        masteryGate: "60 total applications logged? Hugging Face portfolio looking professional?",
        resources: [
          { label: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/" },
          { label: "Hugging Face", url: "https://huggingface.co/" }
        ]
      }
    ]
  },

  // PHASE 4: MLOps + Jobs (Weeks 13–20)
  {
    phase: 4,
    phaseName: "Phase 4 — MLOps + Jobs",
    weekNum: 13,
    badge: "P4 W13",
    title: "MLOps — FastAPI + Docker + GitHub Actions",
    startDate: "Mon Oct 05, 2026",
    days: [
      {
        id: "w13_d1",
        dayCode: "MON (Oct 05)",
        title: "FastAPI — Build a `/predict` Endpoint",
        hours: 2.5,
        tags: ["FastAPI", "REST API", "uvicorn", "Pydantic"],
        study: "Watch Python API Development Course by freeCodeCamp and follow the FastAPI Tutorial to master lightweight inference APIs and data validation.",
        build: "Create a FastAPI app with a `/predict` endpoint that accepts features via a Pydantic model and returns model predictions using a saved Scikit-learn or PyTorch model. Run `uvicorn main:app --reload`.",
        masteryGate: "Can you send a POST request via `curl` or Postman to your local FastAPI `/predict` endpoint and receive a valid JSON response?",
        resources: [
          { label: "Python API Development Course by freeCodeCamp", url: "https://www.youtube.com/watch?v=0sOvCWFmrtA" },
          { label: "FastAPI", url: "https://fastapi.tiangolo.com/" }
        ]
      },
      {
        id: "w13_d2",
        dayCode: "TUE (Oct 06)",
        title: "Docker — Containerise Your ML Model",
        hours: 2.5,
        tags: ["Docker", "Dockerfile", "docker build", "Container"],
        study: "Watch TechWorld with Nana: Docker Tutorial for Beginners to understand containerization fundamentals, image layering, and writing efficient Dockerfile configurations.",
        build: "Write a multi-stage Dockerfile for your FastAPI ML application. Build the Docker image (`docker build`) and run the container locally, verifying that requests route correctly to the `/predict` endpoint.",
        masteryGate: "Can you spin up your containerized ML model from scratch on any machine using a single `docker run` command?",
        resources: [
          { label: "TechWorld with Nana: Docker Tutorial for Beginners", url: "https://www.youtube.com/watch?v=3c-iBn73dDE" },
          { label: "Docker", url: "https://www.docker.com/" }
        ]
      },
      {
        id: "w13_d3",
        dayCode: "WED (Oct 07)",
        title: "GitHub Actions — CI/CD for ML",
        hours: 2.5,
        tags: ["GitHub Actions", "CI/CD", "pytest", "YAML"],
        study: "Watch the GitHub Actions Tutorial by TechWorld with Nana to master basic concepts, workflow YAML syntax, and building automated CI/CD pipelines.",
        build: "Create `.github/workflows/test.yml` configured to trigger on push. Use actions like `actions/checkout` and `actions/setup-python`, run `pip install`, and execute `pytest`. Write 3 tests: model loads, model predicts correct shape, and API returns 200. Push to GitHub and verify tests run automatically in the Actions tab.",
        masteryGate: "Do your automated tests successfully trigger and pass inside the GitHub Actions tab upon pushing new code? Can you explain CI/CD in 2 sentences?",
        resources: [
          { label: "GitHub Actions Tutorial by TechWorld with Nana", url: "https://www.youtube.com/watch?v=R8_veQiYBjI" },
          { label: "GitHub Actions Documentation", url: "https://docs.github.com/en/actions" }
        ]
      },
      {
        id: "w13_d4",
        dayCode: "THU (Oct 08)",
        title: "Model Monitoring + Data Drift",
        hours: 2.5,
        tags: ["Model Monitoring", "Data Drift", "Evidently AI", "Production ML"],
        study: "Detecting data and concept drift in production systems and generating monitoring reports using Evidently AI.",
        build: "Use Evidently AI to compare reference (training) data against production input streams. Generate an HTML drift report highlighting feature distribution shifts.",
        masteryGate: "Can you explain how data drift degrades model performance over time in production?",
        resources: [
          { label: "Evidently AI Documentation", url: "https://docs.evidentlyai.com/" }
        ]
      },
      {
        id: "w13_d5",
        dayCode: "FRI (Oct 09)",
        title: "Week 13 Project — Production ML Service Deployed",
        hours: 2.5,
        tags: ["Production ML", "FastAPI", "Docker", "GitHub Actions", "MLOps"],
        study: "End-to-end MLOps deployment pipeline construction and repository organization.",
        build: "Finalize your production ML service (FastAPI + Docker + automated tests). Ensure all setup steps, API documentation links, and container execution instructions are fully documented in a professional `README.md` and pushed to GitHub.",
        masteryGate: "Is your MLOps pipeline clean, tested, containerized, and documented on GitHub?",
        resources: [
          { label: "GitHub", url: "https://github.com/" }
        ]
      },
      {
        id: "w13_d6",
        dayCode: "SAT (Oct 10)",
        title: "Apply 10 More + SQL StrataScratch",
        hours: 2.5,
        tags: ["Applications", "SQL", "StrataScratch", "Consistency"],
        study: "Job application pipeline execution and advanced SQL practice for data interviews.",
        build: "Apply to 10 more ML/AI roles (bringing your total to 70+). Complete 3 SQL medium/hard problems on StrataScratch. Update your job application tracking sheet.",
        masteryGate: "70 total applications logged? SQL problem-solving speed improving?",
        resources: [
          { label: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/" },
          { label: "StrataScratch", url: "https://www.stratascratch.com/" }
        ]
      }
    ]
  },

  {
    phase: 4,
    phaseName: "Phase 4 — MLOps + Jobs",
    weekNum: 14,
    badge: "P4 W14",
    title: "LLM Applications — RAG + LangChain + AI-Powered Apps",
    startDate: "Mon Oct 12, 2026",
    days: [
      {
        id: "w14_d1",
        dayCode: "MON (Oct 12)",
        title: "Prompt Engineering + Free LLM API",
        hours: 2.5,
        tags: ["Prompt Engineering", "Zero-shot", "Few-shot", "Chain-of-Thought", "Google AI Studio"],
        study: "Watch Elvis Saravia's Prompt Engineering Overview video and read PromptingGuide.ai covering Zero-shot, Few-shot, and Chain-of-Thought prompting techniques.",
        build: "Create a Google AI Studio account, obtain a free API key, and write a Python script using the Gemini API. Build a prompt comparison tool that takes the same question and evaluates 3 prompts: Zero-shot vs. Few-shot vs. Chain-of-Thought. Print all 3 outputs and write a 100-word conclusion on which performed best and why.",
        masteryGate: "Can you explain the difference between zero-shot and few-shot prompting? When does chain-of-thought prompting dramatically improve reasoning performance?",
        resources: [
          { label: "Prompt Engineering Overview by Elvis Saravia", url: "https://www.youtube.com/watch?v=dOxUroR57xs" },
          { label: "PromptingGuide.ai", url: "https://www.promptingguide.ai/" },
          { label: "Google AI Studio — Free Gemini API", url: "https://aistudio.google.com/" }
        ]
      },
      {
        id: "w14_d2",
        dayCode: "TUE (Oct 13)",
        title: "LangChain Basics — Prompts, Chains, and LLMs",
        hours: 2.5,
        tags: ["LangChain", "Prompt Templates", "LLM Chains", "Summarizer"],
        study: "Watch Patrick Loeber's LangChain Crash Course and review the LangChain Documentation to understand core abstractions like models, prompt templates, chains, and agents.",
        build: "Run `pip install langchain`. Build a basic LangChain script using `PromptTemplate` and `LLMChain` to format user queries, pass them to an LLM, and build a text summarizer that splits long articles into chunks, summarizes them, and combines them into a final summary.",
        masteryGate: "What is a chain in LangChain? What is the primary benefit of using LangChain abstraction layers over direct API calls?",
        resources: [
          { label: "LangChain Crash Course by Patrick Loeber", url: "https://www.youtube.com/watch?v=LbT1yp6quS8" },
          { label: "LangChain", url: "https://python.langchain.com/" }
        ]
      },
      {
        id: "w14_d3",
        dayCode: "WED (Oct 14)",
        title: "Retrieval-Augmented Generation (RAG) Pipeline",
        hours: 2.5,
        tags: ["RAG", "Retrieval-Augmented Generation", "ChromaDB", "Vector Store", "Grounded Answers"],
        study: "Watch Pixegami's RAG + Langchain Python Project and follow the LangChain RAG Tutorial to learn how to load text/markdown documents, split them into character-focused chunks, and perform vector retrieval.",
        build: "Build an end-to-end RAG pipeline using Python and LangChain: ingest text documents, split them using `RecursiveCharacterTextSplitter`, store chunks in ChromaDB, set up a retriever, and pass retrieved context into an LLM chain to generate grounded answers with source citations.",
        masteryGate: "Can your RAG pipeline accurately answer specific questions drawn directly from your custom document while citing source chunks?",
        resources: [
          { label: "RAG + Langchain Python Project by Pixegami", url: "https://www.youtube.com/watch?v=tcqEUSNCn8I" },
          { label: "LangChain RAG Tutorial", url: "https://python.langchain.com/docs/tutorials/rag/" }
        ]
      },
      {
        id: "w14_d4",
        dayCode: "THU (Oct 15)",
        title: "Vector Databases + Semantic Search",
        hours: 2.5,
        tags: ["Vector DB", "FAISS", "Chroma", "Cosine Similarity", "Embeddings", "Semantic Search"],
        study: "Watch Fireship: Vector databases are so hot right now and Adrian Twarog: OpenAI Embeddings and Vector Databases Crash Course to understand how high-dimensional text embeddings work, distance metrics (cosine similarity), and how vector databases extend LLMs with long-term memory.",
        build: "Load 100 test sentences, embed them using `sentence-transformers` or OpenAI embeddings, and store them in a local Chroma or FAISS vector database. Build a semantic search tool where users type a query and retrieve the top-5 most similar sentences using cosine similarity without keyword matching. Compare keyword vs. semantic search on 5 test queries.",
        masteryGate: "What is cosine similarity? Why used for embeddings instead of Euclidean distance?",
        resources: [
          { label: "Fireship: Vector databases are so hot right now", url: "https://www.youtube.com/watch?v=klTvEwg3oJ4" },
          { label: "Adrian Twarog: OpenAI Embeddings and Vector Databases Crash Course", url: "https://www.youtube.com/watch?v=ySus5ZS0b94" },
          { label: "Chroma", url: "https://www.trychroma.com/" },
          { label: "FAISS GitHub", url: "https://github.com/facebookresearch/faiss" }
        ]
      },
      {
        id: "w14_d5",
        dayCode: "FRI (Oct 16)",
        title: "Week 14 Project — AI Knowledge Assistant Web App",
        hours: 2.5,
        tags: ["RAG Project", "Streamlit", "LangChain", "Vector DB", "Deployment", "PDF Q&A"],
        study: "End-to-end deployment of an AI-powered RAG web application using Streamlit.",
        build: "Build a Streamlit app where users can upload custom PDFs, index them into a vector database instantly, and chat with their data via a RAG pipeline. Deploy live using Streamlit Cloud and push code to GitHub.",
        masteryGate: "Can anyone visit your live Streamlit RAG app, upload a document, and ask questions about it successfully?",
        resources: [
          { label: "Streamlit Cloud", url: "https://streamlit.io/cloud" },
          { label: "GitHub", url: "https://github.com/" }
        ]
      },
      {
        id: "w14_d6",
        dayCode: "SAT (Oct 17)",
        title: "Apply 10 More + Behavioural Interview Prep",
        hours: 2.5,
        tags: ["Applications", "STAR Method", "Behavioural Interview Prep", "Consistency"],
        study: "Job application pipeline execution and STAR-method behavioral interview preparation.",
        build: "Apply to 10 more ML/AI roles (bringing total to 80+). Draft 3 STAR-method behavioral stories. Update your job application tracking sheet.",
        masteryGate: "80 total applications logged? Behavioral stories polished?",
        resources: [
          { label: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/" },
          { label: "YouTube: STAR method interview tech", url: "https://www.youtube.com/results?search_query=star+method+interview+tech" }
        ]
      }
    ]
  },

  {
    phase: 4,
    phaseName: "Phase 4 — MLOps + Jobs",
    weekNum: 15,
    badge: "P4 W15",
    title: "Portfolio Polish + Resume + LinkedIn + 100+ Applications",
    startDate: "Mon Oct 19, 2026",
    days: [
      {
        id: "w15_d1",
        dayCode: "MON (Oct 19)",
        title: "Portfolio Website + GitHub Profile README",
        hours: 2.5,
        tags: ["Portfolio", "GitHub README", "Personal Brand", "Showcase"],
        study: "Read Eugene Yan: What real ML work looks like and review awesome-readme examples to structure a high-converting developer portfolio and highlight top ML/AI projects.",
        build: "Update every project README: Problem (2-3 sentences), Approach (models + why), Results (accuracy + live demo link), How to Run, Tech Stack. Create GitHub profile README (repo named username/username). Show your 20-week learning journey.",
        masteryGate: "Send GitHub to 2 people. Honest question: does this look like a junior ML engineer's profile? Act on all feedback.",
        resources: [
          { label: "Eugene Yan: What real ML work looks like", url: "https://eugeneyan.com/writing/end-to-end-recsys/" },
          { label: "awesome-readme: examples of great READMEs", url: "https://github.com/matiassingers/awesome-readme" },
          { label: "GitHub", url: "https://github.com/" }
        ]
      },
      {
        id: "w15_d2",
        dayCode: "TUE (Oct 20)",
        title: "LinkedIn Optimization",
        hours: 2.5,
        tags: ["LinkedIn", "Headline", "About Section", "Skills"],
        study: "Read Jason Mayes' ML Job Guide to master LinkedIn SEO, headline crafting, and structuring professional summaries for ML/AI engineers.",
        build: "Update your LinkedIn headline, 'About' section, and experience bullets with target keywords (PyTorch, FastAPI, MLOps, RAG).",
        masteryGate: "Is your LinkedIn profile fully branded and optimized for recruiter discovery?",
        resources: [
          { label: "Jason Mayes: How to get a job in ML", url: "https://www.linkedin.com/pulse/how-get-job-machine-learning-2023-guide-jason-mayes/" },
          { label: "LinkedIn", url: "https://www.linkedin.com/" }
        ]
      },
      {
        id: "w15_d3",
        dayCode: "WED (Oct 21)",
        title: "Resume Final Polish (ATS Optimization)",
        hours: 2.5,
        tags: ["Resume", "Overleaf", "Every Bullet Metric", "One Page"],
        study: "Read the Exponent ML Engineer Resume Guide covering Applicant Tracking System (ATS) keyword optimization, formatting rules, and impact statements.",
        build: "Review your 1-page resume using Jake's Resume Template on Overleaf. Ensure every single bullet point features a measurable metric (e.g., 'Built classifier achieving 84% accuracy').",
        masteryGate: "Is your resume fully optimized to pass automated ATS filters?",
        resources: [
          { label: "Overleaf: Jake's Resume Template", url: "https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs" },
          { label: "Exponent: ML Engineer Resume Guide", url: "https://www.tryexponent.com/guides/resume" }
        ]
      },
      {
        id: "w15_d4",
        dayCode: "THU (Oct 22)",
        title: "Interview Prep Round 2",
        hours: 2.5,
        tags: ["Interview Prep", "ML Theory", "Record Yourself", "Improve"],
        study: "Core machine learning theory, system design fundamentals, and clear technical communication.",
        build: "Practice explaining complex ML concepts on camera. Record yourself answering technical questions and review video/audio for filler words and clarity.",
        masteryGate: "Can you explain model architectures and algorithmic trade-offs smoothly under recording conditions?",
        resources: [
          { label: "LeetCode", url: "https://leetcode.com/" }
        ]
      },
      {
        id: "w15_d5",
        dayCode: "FRI (Oct 23)",
        title: "Apply 20 More + Cold LinkedIn Outreach",
        hours: 2.5,
        tags: ["20 Applications", "Cold DMs", "Tracking Sheet", "100+ Total"],
        study: "High-volume application workflows and cold outreach strategies for recruiters and engineering managers.",
        build: "Apply to 20 targeted roles on LinkedIn Jobs (bringing your cumulative total to 100+). Send 5 personalized cold messages to engineering managers. Log all entries into your tracking sheet.",
        masteryGate: "100+ total applications officially logged in your master tracking sheet?",
        resources: [
          { label: "LinkedIn Jobs", url: "https://www.linkedin.com/jobs/" }
        ]
      },
      {
        id: "w15_d6",
        dayCode: "SAT (Oct 24)",
        title: "Salary Research + Negotiation Prep",
        hours: 2.5,
        tags: ["Salary Research", "15 LPA", "Negotiation", "Market Rate"],
        study: "Researching AI/ML engineer salary compensation bands, market rates, and structured negotiation strategies.",
        build: "Research market rates for Junior/Mid-level ML Engineers on Levels.fyi. Outline a negotiation strategy for base salary vs. equity components.",
        masteryGate: "Do you know your target market compensation benchmarks and negotiation approach?",
        resources: [
          { label: "Levels.fyi", url: "https://www.levels.fyi/" }
        ]
      }
    ]
  },

  {
    phase: 4,
    phaseName: "Phase 4 — MLOps + Jobs",
    weekNum: 16,
    badge: "P4 W16",
    title: "Advanced Projects + Consistent Applications",
    startDate: "Mon Oct 26, 2026",
    days: [
      {
        id: "w16_d1",
        dayCode: "MON (Oct 26)",
        title: "Fine-Tuning Llama-3 / Mistral with QLoRA",
        hours: 2.5,
        tags: ["QLoRA", "PEFT", "Unsloth", "Fine-Tuning"],
        study: "Study Unsloth AI & QLoRA parameter-efficient fine-tuning documentation.",
        build: "Fine-tune Llama-3 8B on custom instruction dataset using Unsloth on Google Colab GPU.",
        masteryGate: "Export LoRA adapter weights and test fine-tuned model responses.",
        resources: [
          { label: "Unsloth AI Documentation", url: "https://unsloth.ai/" }
        ]
      },
      {
        id: "w16_d2",
        dayCode: "TUE (Oct 27)",
        title: "Model Quantization & vLLM Serving",
        hours: 2.5,
        tags: ["GGUF", "vLLM", "High-Throughput"],
        study: "Read vLLM documentation for high-throughput LLM serving.",
        build: "Convert fine-tuned LLM to GGUF format and serve via vLLM engine.",
        masteryGate: "Benchmark tokens/second generation speed.",
        resources: [
          { label: "vLLM Documentation", url: "https://docs.vllm.ai/" }
        ]
      },
      {
        id: "w16_d3",
        dayCode: "WED (Oct 28)",
        title: "Multi-Modal AI Application Development",
        hours: 2.5,
        tags: ["Vision LM", "Whisper", "Audio AI"],
        study: "Explore Hugging Face Multi-Modal models (Vision & Audio).",
        build: "Build multi-modal app accepting audio input (Whisper speech-to-text) and analyzing images.",
        masteryGate: "Deploy multi-modal prototype app.",
        resources: [
          { label: "Hugging Face Multimodal", url: "https://huggingface.co/" }
        ]
      },
      {
        id: "w16_d4",
        dayCode: "THU (Oct 29)",
        title: "Daily LeetCode Patterns & Data Structures",
        hours: 2.5,
        tags: ["Two Pointers", "Sliding Window", "Trees"],
        study: "Study NeetCode 150 roadmap.",
        build: "Solve 3 LeetCode medium problems on Sliding Window & Binary Trees.",
        masteryGate: "Explain solution time & space complexity clearly.",
        resources: [
          { label: "NeetCode 150 Roadmap", url: "https://neetcode.io/" }
        ]
      },
      {
        id: "w16_d5",
        dayCode: "FRI (Oct 30)",
        title: "Mock Technical Screenings & System Coding",
        hours: 2.5,
        tags: ["Technical Interview", "Live Coding"],
        study: "Practice live coding interviews on Pramp / Interviewing.io.",
        build: "Complete 1-on-1 peer mock technical interview solving Python data structure problem.",
        masteryGate: "Receive positive peer feedback on code communication.",
        resources: [
          { label: "Pramp Peer Interviews", url: "https://www.pramp.com/" }
        ]
      },
      {
        id: "w16_d6",
        dayCode: "SAT (Oct 31)",
        title: "20+ Weekly Job Applications Push",
        hours: 2.5,
        tags: ["Job Search", "Outreach", "Applications"],
        study: "Research Y Combinator Work at a Startup job portal.",
        build: "Submit 20 targeted applications to fast-growing AI startups.",
        masteryGate: "Follow up on previous week applications.",
        resources: [
          { label: "Y Combinator Startups", url: "https://www.workatastartup.com/" }
        ]
      }
    ]
  },

  {
    phase: 4,
    phaseName: "Phase 4 — MLOps + Jobs",
    weekNum: 17,
    badge: "P4 W17",
    title: "System Design + Advanced Interviews + SQL Advanced",
    startDate: "Mon Nov 02, 2026",
    days: [
      {
        id: "w17_d1",
        dayCode: "MON (Nov 02)",
        title: "ML System Design Principles (Data Ingestion & Latency)",
        hours: 2.5,
        tags: ["ML System Design", "Scalability"],
        study: "Read Chip Huyen's 'Designing Machine Learning Systems' book overview.",
        build: "Design real-time recommendation system architecture (batch vs streaming ingestion).",
        masteryGate: "Draw system architecture diagram covering training, serving, and data store.",
        resources: [
          { label: "Designing ML Systems", url: "https://huyenchip.com/" }
        ]
      },
      {
        id: "w17_d2",
        dayCode: "TUE (Nov 03)",
        title: "Advanced SQL (Window Functions & Complex CTEs)",
        hours: 2.5,
        tags: ["SQL Window Functions", "DENSE_RANK"],
        study: "Study PostgreSQL tutorial on Window Functions (ROW_NUMBER, DENSE_RANK, LAG, LEAD).",
        build: "Solve 10 advanced SQL window function problems.",
        masteryGate: "Calculate running totals and period-over-period growth in SQL.",
        resources: [
          { label: "PostgreSQL Tutorial", url: "https://www.postgresqltutorial.com/" }
        ]
      },
      {
        id: "w17_d3",
        dayCode: "WED (Nov 04)",
        title: "Data Engineering Fundamentals for ML",
        hours: 2.5,
        tags: ["Airflow", "Spark", "Data Pipelines"],
        study: "Study Apache Airflow DAG concepts & PySpark dataframes.",
        build: "Write basic Apache Airflow DAG scheduling daily data preprocessing script.",
        masteryGate: "Test DAG execution in local Airflow instance.",
        resources: [
          { label: "Apache Airflow", url: "https://airflow.apache.org/" }
        ]
      },
      {
        id: "w17_d4",
        dayCode: "THU (Nov 05)",
        title: "Deep Learning Theory Review & Interview Prep",
        hours: 2.5,
        tags: ["Deep Learning Qs", "Gradients"],
        study: "Review top 50 Machine Learning & Deep Learning interview questions.",
        build: "Write concise answers to questions on overfitting, gradient vanishing, regularization, and transformer attention.",
        masteryGate: "Mock answer 5 questions out loud without hesitation.",
        resources: [
          { label: "ML Interview Questions", url: "https://github.com/" }
        ]
      },
      {
        id: "w17_d5",
        dayCode: "FRI (Nov 06)",
        title: "ML System Design Mock Interview Practice",
        hours: 2.5,
        tags: ["System Design", "Architecture"],
        study: "Study ByteByteGo ML System Design breakdown.",
        build: "Conduct mock ML system design interview: 'Design Video Recommendation Engine'.",
        masteryGate: "Present candidate architecture with trade-off analysis.",
        resources: [
          { label: "ByteByteGo System Design", url: "https://bytebytego.com/" }
        ]
      },
      {
        id: "w17_d6",
        dayCode: "SAT (Nov 07)",
        title: "Application Follow-ups & Recruiter Connects",
        hours: 2.5,
        tags: ["Follow-ups", "Applications", "Networking"],
        study: "Study application follow-up strategies.",
        build: "Send polite follow-up emails for applications submitted 10 days ago.",
        masteryGate: "Log all responses and schedule upcoming interview calls.",
        resources: [
          { label: "Career Karma", url: "https://careerkarma.com/" }
        ]
      }
    ]
  },

  {
    phase: 4,
    phaseName: "Phase 4 — MLOps + Jobs",
    weekNum: 18,
    badge: "P4 W18",
    title: "Behavioural Interviews + Salary Research + 150+ Applications",
    startDate: "Mon Nov 09, 2026",
    days: [
      {
        id: "w18_d1",
        dayCode: "MON (Nov 09)",
        title: "STAR Method for Behavioral Interviews",
        hours: 2.5,
        tags: ["STAR Method", "Behavioral Qs"],
        study: "Read The Muse guide on STAR method (Situation, Task, Action, Result).",
        build: "Prepare 5 STAR stories covering technical conflict, tight deadline, failure & recovery, leadership, and innovation.",
        masteryGate: "Practice speaking stories under 2 minutes each.",
        resources: [
          { label: "Behavioral Guide", url: "https://www.themuse.com/" }
        ]
      },
      {
        id: "w18_d2",
        dayCode: "TUE (Nov 10)",
        title: "AI/ML Compensation & Market Salary Research",
        hours: 2.5,
        tags: ["Salary Research", "Levels.fyi", "Equity"],
        study: "Study Levels.fyi AI Engineer compensation data across locations.",
        build: "Define target salary range, minimum acceptable offer, and equity expectations.",
        masteryGate: "Know market rates for Junior/Mid AI/ML Engineer roles.",
        resources: [
          { label: "Levels.fyi Salary Data", url: "https://www.levels.fyi/" }
        ]
      },
      {
        id: "w18_d3",
        dayCode: "WED (Nov 11)",
        title: "Negotiating Job Offers & Equity Packages",
        hours: 2.5,
        tags: ["Negotiation", "Offer Review"],
        study: "Read Fearless Salary Negotiation guide for tech roles.",
        build: "Write offer negotiation script and counter-offer email template.",
        masteryGate: "Practice offer negotiation conversation with a mentor/peer.",
        resources: [
          { label: "Fearless Negotiation", url: "https://fearlesssalarynegotiation.com/" }
        ]
      },
      {
        id: "w18_d4",
        dayCode: "THU (Nov 12)",
        title: "Portfolio Video Walkthrough Demos",
        hours: 2.5,
        tags: ["Video Demo", "Loom", "Showcase"],
        study: "Watch high-converting technical project demo videos.",
        build: "Record 2-minute Loom video demo walking through your Capstone RAG & ML apps.",
        masteryGate: "Embed Loom video link into your portfolio site & LinkedIn.",
        resources: [
          { label: "Loom Video Recorder", url: "https://www.loom.com/" }
        ]
      },
      {
        id: "w18_d5",
        dayCode: "FRI (Nov 13)",
        title: "Reaching 150+ Total Applications",
        hours: 2.5,
        tags: ["Job Applications", "Milestone"],
        study: "Explore Hired.com tech candidate profile creation.",
        build: "Submit applications bringing total applications past 150.",
        masteryGate: "Milestone: 150+ Applications Reached!",
        resources: [
          { label: "Hired.com Tech Jobs", url: "https://hired.com/" }
        ]
      },
      {
        id: "w18_d6",
        dayCode: "SAT (Nov 14)",
        title: "Weekly Application Audit & Progress Review",
        hours: 2.5,
        tags: ["Job Tracker", "Audit"],
        study: "Audit job application conversion funnel metrics (App -> Screening -> Tech Interview -> Offer).",
        build: "Identify bottlenecks in application funnel and optimize strategy.",
        masteryGate: "Update application status board.",
        resources: [
          { label: "Huntr Job Tracker", url: "https://huntr.co/" }
        ]
      }
    ]
  },

  {
    phase: 4,
    phaseName: "Phase 4 — MLOps + Jobs",
    weekNum: 19,
    badge: "P4 W19",
    title: "Interviews + New Projects + Never Stop Building",
    startDate: "Mon Nov 16, 2026",
    days: [
      {
        id: "w19_d1",
        dayCode: "MON (Nov 16)",
        title: "Active Interview Loops & Live Coding Drills",
        hours: 2.5,
        tags: ["Live Coding", "Python", "Pairing"],
        study: "Practice live timed coding drills on HackerRank.",
        build: "Solve 3 timed algorithm challenges under 20 minutes each.",
        masteryGate: "Pass all test cases on first submission run.",
        resources: [
          { label: "HackerRank Practice", url: "https://www.hackerrank.com/" }
        ]
      },
      {
        id: "w19_d2",
        dayCode: "TUE (Nov 17)",
        title: "Building Autonomous Agentic Workflow (LangGraph)",
        hours: 2.5,
        tags: ["AI Agents", "LangGraph", "AutoGen"],
        study: "Study LangGraph documentation for multi-agent workflows.",
        build: "Build multi-agent research workflow (Researcher Agent -> Writer Agent -> Reviewer Agent).",
        masteryGate: "Agents execute cyclic feedback loop to produce polished research output.",
        resources: [
          { label: "LangGraph Docs", url: "https://langchain-ai.github.io/langgraph/" }
        ]
      },
      {
        id: "w19_d3",
        dayCode: "WED (Nov 18)",
        title: "Machine Learning Research Paper Deep Dive",
        hours: 2.5,
        tags: ["Research Papers", "ArXiv"],
        study: "Read recent top-cited AI paper on Papers With Code.",
        build: "Write concise 1-page paper summary explaining novelty, methodology, and results.",
        masteryGate: "Implement core algorithm from paper in PyTorch code.",
        resources: [
          { label: "Papers With Code", url: "https://paperswithcode.com/" }
        ]
      },
      {
        id: "w19_d4",
        dayCode: "THU (Nov 19)",
        title: "Refactoring Codebase for High Speed & Scalability",
        hours: 2.5,
        tags: ["Code Quality", "AsyncIO"],
        study: "Study Python AsyncIO & performance profiling.",
        build: "Refactor async network calls and profile memory usage with memory_profiler.",
        masteryGate: "Achieve 2x latency reduction on API endpoints.",
        resources: [
          { label: "Python AsyncIO Docs", url: "https://docs.python.org/3/library/asyncio.html" }
        ]
      },
      {
        id: "w19_d5",
        dayCode: "FRI (Nov 20)",
        title: "Targeted Applications for Top AI Unicorns",
        hours: 2.5,
        tags: ["Unicorns", "AI Labs"],
        study: "Research top-funded AI unicorn companies.",
        build: "Submit targeted applications with tailored cover notes to top AI engineering teams.",
        masteryGate: "Connect directly with engineering leads on LinkedIn.",
        resources: [
          { label: "TechCrunch AI News", url: "https://techcrunch.com/" }
        ]
      },
      {
        id: "w19_d6",
        dayCode: "SAT (Nov 21)",
        title: "Post-Interview Feedback Analysis & Strategy",
        hours: 2.5,
        tags: ["Interview Retro", "Feedback Loop"],
        study: "Read Glassdoor interview feedback reviews for targeted companies.",
        build: "Conduct post-interview debrief, note questions asked, and refine weak areas.",
        masteryGate: "Update interview prep master notebook.",
        resources: [
          { label: "Glassdoor Reviews", url: "https://www.glassdoor.com/" }
        ]
      }
    ]
  },

  {
    phase: 4,
    phaseName: "Phase 4 — MLOps + Jobs",
    weekNum: 20,
    badge: "P4 W20",
    title: "Final Week — Wrap Up and Keep Going",
    startDate: "Mon Nov 23, 2026",
    days: [
      {
        id: "w20_d1",
        dayCode: "MON (Nov 23)",
        title: "20-Week Comprehensive Audit & Mastery Check",
        hours: 2.5,
        tags: ["Audit", "Mastery Check"],
        study: "Review Roadmap.sh AI / Data Scientist career roadmap.",
        build: "Audit all 120 completed modules and verify project live links.",
        masteryGate: "120 of 120 daily modules completed!",
        resources: [
          { label: "Roadmap.sh AI Roadmap", url: "https://roadmap.sh/ai-data-scientist" }
        ]
      },
      {
        id: "w20_d2",
        dayCode: "TUE (Nov 24)",
        title: "Finalizing Master Portfolio & Video Showcase",
        hours: 2.5,
        tags: ["Master Portfolio", "Final Release"],
        study: "Review final master portfolio design.",
        build: "Publish complete master portfolio with 20-week learning journey summary and projects.",
        masteryGate: "Share portfolio link with community.",
        resources: [
          { label: "GitHub Profile", url: "https://github.com/" }
        ]
      },
      {
        id: "w20_d3",
        dayCode: "WED (Nov 25)",
        title: "Setting Up Continuous Learning Plan",
        hours: 2.5,
        tags: ["Continuous Learning", "AI News"],
        study: "Subscribe to TLDR AI & Import AI research newsletters.",
        build: "Establish daily 1-hour habit for reading new AI research papers & building.",
        masteryGate: "Set up RSS feed for arXiv AI papers.",
        resources: [
          { label: "TLDR AI Newsletter", url: "https://tldr.tech/ai" }
        ]
      },
      {
        id: "w20_d4",
        dayCode: "THU (Nov 26)",
        title: "Celebrating Roadmap Completion & Community Sharing",
        hours: 2.5,
        tags: ["Milestone", "Community Post"],
        study: "Write inspirational roadmap completion post on Twitter / X & LinkedIn.",
        build: "Publish viral thread detailing key lessons learned over 20 weeks of building AI/ML apps daily.",
        masteryGate: "Celebrate your achievement!",
        resources: [
          { label: "Twitter / X Tech", url: "https://x.com/" }
        ]
      },
      {
        id: "w20_d5",
        dayCode: "FRI (Nov 27)",
        title: "First 90 Days Onboarding Strategy",
        hours: 2.5,
        tags: ["Career Growth", "Onboarding"],
        study: "Read Harvard Business Review 'The First 90 Days' strategy.",
        build: "Formulate action plan for making fast engineering impact in your upcoming AI role.",
        masteryGate: "Ready for day 1 on the job!",
        resources: [
          { label: "First 90 Days HBR", url: "https://hbr.org/" }
        ]
      },
      {
        id: "w20_d6",
        dayCode: "SAT (Nov 28)",
        title: "Career Acceleration & Ongoing Growth",
        hours: 2.5,
        tags: ["Senior AI Path", "Lifetime Builder"],
        study: "Study Kaggle Grandmaster path & Senior AI Engineer career trajectories.",
        build: "Set 1-year career goals: Senior AI Engineer / AI Tech Lead.",
        masteryGate: "Never stop building. The journey has just begun!",
        resources: [
          { label: "Kaggle Grandmasters", url: "https://www.kaggle.com/" }
        ]
      }
    ]
  }
];

// INSPIRATIONAL QUOTES
const MOTIVATIONAL_QUOTES = [
  "Your first Streamlit deployment is your first step toward 15 LPA.",
  "Consistency is the magic bullet in Machine Learning engineering.",
  "Ship code daily. A working pipeline beats 10 unexecuted ideas.",
  "Transformers didn't conquer AI overnight, and neither will you — stay focused.",
  "Great AI Engineers aren't born; they are built 2.5 hours at a time."
];

// 2. STATE MANAGEMENT & LOCAL STORAGE
class AppState {
  constructor() {
    this.STORAGE_KEY = "AIML_TRACKER_STATE_V4";
    this.state = this.loadState();
  }

  getDefaultState() {
    return {
      completedTasks: {}, // { taskId: true }
      loggedTime: 0, // total seconds logged via timer
      dailyLogs: {}, // { "YYYY-MM-DD": totalSeconds }
      timerSeconds: 0,
      activeFilter: "all", // "all", "this-week", "pending", "done"
      activePhase: "all", // "all", 1, 2, 3, 4
      searchQuery: "",
      openWeeks: { 1: true } // Week 1 open by default
    };
  }

  loadState() {
    try {
      const saved = localStorage.getItem(this.STORAGE_KEY);
      if (saved) {
        return { ...this.getDefaultState(), ...JSON.parse(saved) };
      }
    } catch (e) {
      console.warn("Failed to read localStorage:", e);
    }
    return this.getDefaultState();
  }

  saveState() {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.error("Failed to save to localStorage:", e);
    }
  }

  toggleTask(taskId) {
    if (this.state.completedTasks[taskId]) {
      delete this.state.completedTasks[taskId];
    } else {
      this.state.completedTasks[taskId] = true;
    }
    this.saveState();
  }

  isTaskCompleted(taskId) {
    return !!this.state.completedTasks[taskId];
  }

  addLoggedSeconds(seconds) {
    this.state.loggedTime += seconds;
    const todayKey = new Date().toISOString().split('T')[0];
    this.state.dailyLogs[todayKey] = (this.state.dailyLogs[todayKey] || 0) + seconds;
    this.saveState();
  }

  getTodayLoggedHours() {
    const todayKey = new Date().toISOString().split('T')[0];
    const sec = this.state.dailyLogs[todayKey] || 0;
    return (sec / 3600).toFixed(1);
  }

  resetAll() {
    this.state = this.getDefaultState();
    this.saveState();
  }
}

// Instantiate state
const appState = new AppState();

// 3. FOCUS TIMER ENGINE
class FocusTimer {
  constructor(state, onTick, onStatusChange) {
    this.state = state;
    this.onTick = onTick;
    this.onStatusChange = onStatusChange;
    this.seconds = 0;
    this.timerId = null;
    this.isRunning = false;
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.onStatusChange("FOCUSING");
    this.timerId = setInterval(() => {
      this.seconds++;
      this.onTick(this.formatTime(this.seconds));
    }, 1000);
  }

  pause() {
    if (!this.isRunning) return;
    this.isRunning = false;
    clearInterval(this.timerId);
    this.timerId = null;
    this.onStatusChange("PAUSED");
  }

  toggle() {
    if (this.isRunning) {
      this.pause();
    } else {
      this.start();
    }
  }

  reset() {
    this.pause();
    this.seconds = 0;
    this.onTick(this.formatTime(0));
    this.onStatusChange("STOPPED");
  }

  logTime() {
    if (this.seconds <= 0) return 0;
    const logged = this.seconds;
    this.state.addLoggedSeconds(logged);
    this.reset();
    return logged;
  }

  addMinutes(mins) {
    this.seconds += mins * 60;
    this.onTick(this.formatTime(this.seconds));
  }

  formatTime(totalSec) {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }
}

// 4. UI CONTROLLER & RENDERERS
class UIController {
  constructor() {
    this.timer = new FocusTimer(
      appState,
      (formattedStr) => this.updateTimerDisplay(formattedStr),
      (statusStr) => this.updateTimerStatus(statusStr)
    );

    this.initDOM();
    this.bindEvents();
    this.renderAll();
  }

  initDOM() {
    // Header elements
    this.headerStatusBadge = document.getElementById("headerStatusBadge");
    this.statusText = document.getElementById("statusText");
    this.headerStreakText = document.getElementById("headerStreakText");
    this.currentDateStr = document.getElementById("currentDateStr");

    // Timer elements
    this.timerDisplay = document.getElementById("timerDisplay");
    this.timerModeBadge = document.getElementById("timerModeBadge");
    this.btnStartTimer = document.getElementById("btnStartTimer");
    this.startTimerLabel = document.getElementById("startTimerLabel");
    this.btnLogTimer = document.getElementById("btnLogTimer");
    this.btnResetTimer = document.getElementById("btnResetTimer");
    this.todayLoggedHrs = document.getElementById("todayLoggedHrs");

    // Stats elements
    this.statDaysDone = document.getElementById("statDaysDone");
    this.statWksDone = document.getElementById("statWksDone");
    this.statTotalHrs = document.getElementById("statTotalHrs");
    this.statStreak = document.getElementById("statStreak");
    this.statOverallPct = document.getElementById("statOverallPct");
    this.barOverall = document.getElementById("barOverall");
    this.statProgressCount = document.getElementById("statProgressCount");

    // Phase Bars
    this.p1Pct = document.getElementById("p1Pct");
    this.barP1 = document.getElementById("barP1");
    this.p2Pct = document.getElementById("p2Pct");
    this.barP2 = document.getElementById("barP2");
    this.p3Pct = document.getElementById("p3Pct");
    this.barP3 = document.getElementById("barP3");
    this.p4Pct = document.getElementById("p4Pct");
    this.barP4 = document.getElementById("barP4");

    // Heatmap & Quote
    this.heatmapContainer = document.getElementById("heatmapContainer");
    this.heatmapTotalDone = document.getElementById("heatmapTotalDone");
    this.quoteDisplay = document.getElementById("quoteDisplay");

    // Filters & Accordions
    this.searchInput = document.getElementById("searchInput");
    this.btnClearSearch = document.getElementById("btnClearSearch");
    this.weeksContainer = document.getElementById("weeksContainer");
    this.toastContainer = document.getElementById("toastContainer");

    // Set today's date
    const now = new Date();
    const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    this.currentDateStr.textContent = now.toLocaleDateString('en-US', options);
  }

  bindEvents() {
    // Timer Events
    this.btnStartTimer.addEventListener("click", () => {
      this.timer.toggle();
    });

    this.btnLogTimer.addEventListener("click", () => {
      const loggedSec = this.timer.logTime();
      if (loggedSec > 0) {
        const mins = Math.round(loggedSec / 60);
        this.showToast(`Logged ${mins} minutes of deep work!`);
        this.renderStats();
        this.renderHeatmap();
      } else {
        this.showToast("No active timer duration to log.");
      }
    });

    this.btnResetTimer.addEventListener("click", () => {
      this.timer.reset();
    });

    document.querySelectorAll(".chip-preset").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const mins = parseInt(e.target.dataset.mins, 10);
        this.timer.addMinutes(mins);
        this.showToast(`Added +${mins}m to focus timer.`);
      });
    });

    document.getElementById("btnQuickFocus").addEventListener("click", () => {
      this.timer.start();
      document.querySelector(".timer-card").scrollIntoView({ behavior: 'smooth' });
    });

    // Reset App Progress
    document.getElementById("btnResetApp").addEventListener("click", () => {
      if (confirm("Are you sure you want to reset all progress, streak, and logged hours?")) {
        appState.resetAll();
        this.timer.reset();
        this.renderAll();
        this.showToast("All progress reset.");
      }
    });

    // Filter Tabs (All Weeks, This Week, Pending, Done)
    document.querySelectorAll(".filter-tab").forEach(tab => {
      tab.addEventListener("click", (e) => {
        document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
        e.target.classList.add("active");
        appState.state.activeFilter = e.target.dataset.filter;
        appState.saveState();
        this.renderWeeks();
      });
    });

    // Phase Filter Chips
    document.querySelectorAll(".phase-chip").forEach(chip => {
      chip.addEventListener("click", (e) => {
        document.querySelectorAll(".phase-chip").forEach(c => c.classList.remove("active"));
        e.target.classList.add("active");
        appState.state.activePhase = e.target.dataset.phase;
        appState.saveState();
        this.renderWeeks();
      });
    });

    // Search Input
    this.searchInput.addEventListener("input", (e) => {
      appState.state.searchQuery = e.target.value.trim().toLowerCase();
      this.renderWeeks();
    });

    this.btnClearSearch.addEventListener("click", () => {
      this.searchInput.value = "";
      appState.state.searchQuery = "";
      this.renderWeeks();
    });

    // Expand / Collapse All
    document.getElementById("btnExpandAll").addEventListener("click", () => {
      SYLLABUS_DATA.forEach(w => appState.state.openWeeks[w.weekNum] = true);
      appState.saveState();
      this.renderWeeks();
    });

    document.getElementById("btnCollapseAll").addEventListener("click", () => {
      appState.state.openWeeks = {};
      appState.saveState();
      this.renderWeeks();
    });
  }

  updateTimerDisplay(timeStr) {
    this.timerDisplay.textContent = timeStr;
  }

  updateTimerStatus(statusStr) {
    this.timerModeBadge.textContent = statusStr;
    if (statusStr === "FOCUSING") {
      this.startTimerLabel.textContent = "PAUSE";
      this.btnStartTimer.classList.remove("btn-primary");
      this.btnStartTimer.classList.add("btn-secondary");
      this.headerStatusBadge.className = "status-badge focusing";
      this.statusText.textContent = "FOCUSING";
    } else {
      this.startTimerLabel.textContent = "START";
      this.btnStartTimer.classList.remove("btn-secondary");
      this.btnStartTimer.classList.add("btn-primary");
      this.headerStatusBadge.className = "status-badge ready";
      this.statusText.textContent = "READY";
    }
  }

  renderAll() {
    this.renderStats();
    this.renderHeatmap();
    this.renderWeeks();
    this.renderRandomQuote();
  }

  renderRandomQuote() {
    const idx = Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length);
    this.quoteDisplay.textContent = MOTIVATIONAL_QUOTES[idx];
  }

  calculateMetrics() {
    let totalTasks = 0;
    let completedCount = 0;
    let completedTaskHours = 0;
    let completedWeeksCount = 0;

    const phaseStats = {
      1: { total: 0, done: 0 },
      2: { total: 0, done: 0 },
      3: { total: 0, done: 0 },
      4: { total: 0, done: 0 }
    };

    SYLLABUS_DATA.forEach(week => {
      let weekDoneCount = 0;
      week.days.forEach(day => {
        totalTasks++;
        phaseStats[week.phase].total++;
        if (appState.isTaskCompleted(day.id)) {
          completedCount++;
          completedTaskHours += day.hours;
          weekDoneCount++;
          phaseStats[week.phase].done++;
        }
      });

      if (weekDoneCount === week.days.length) {
        completedWeeksCount++;
      }
    });

    const timerHours = appState.state.loggedTime / 3600;
    const aggregateTotalHours = completedTaskHours + timerHours;

    // Calculate active streak
    const streak = completedCount > 0 ? Math.min(completedCount, Math.ceil(completedCount / 2)) : 0;

    return {
      totalTasks,
      completedCount,
      completedWeeksCount,
      aggregateTotalHours,
      streak,
      phaseStats
    };
  }

  renderStats() {
    const m = this.calculateMetrics();

    this.statDaysDone.textContent = m.completedCount;
    this.statWksDone.textContent = m.completedWeeksCount;
    this.statTotalHrs.textContent = m.aggregateTotalHours.toFixed(1);
    this.statStreak.textContent = m.streak;
    this.headerStreakText.textContent = `${m.streak} Day Streak`;

    // Overall Progress %
    const overallPct = Math.round((m.completedCount / m.totalTasks) * 100) || 0;
    this.statOverallPct.textContent = `${overallPct}%`;
    this.barOverall.style.width = `${overallPct}%`;
    this.statProgressCount.textContent = `${m.completedCount} of ${m.totalTasks} daily modules completed`;

    // Phase Breakdown
    const p1PctVal = Math.round((m.phaseStats[1].done / m.phaseStats[1].total) * 100) || 0;
    const p2PctVal = Math.round((m.phaseStats[2].done / m.phaseStats[2].total) * 100) || 0;
    const p3PctVal = Math.round((m.phaseStats[3].done / m.phaseStats[3].total) * 100) || 0;
    const p4PctVal = Math.round((m.phaseStats[4].done / m.phaseStats[4].total) * 100) || 0;

    this.p1Pct.textContent = `${p1PctVal}%`;
    this.barP1.style.width = `${p1PctVal}%`;
    this.p2Pct.textContent = `${p2PctVal}%`;
    this.barP2.style.width = `${p2PctVal}%`;
    this.p3Pct.textContent = `${p3PctVal}%`;
    this.barP3.style.width = `${p3PctVal}%`;
    this.p4Pct.textContent = `${p4PctVal}%`;
    this.barP4.style.width = `${p4PctVal}%`;

    // Today Logged
    this.todayLoggedHrs.textContent = appState.getTodayLoggedHours();
  }

  renderHeatmap() {
    this.heatmapContainer.innerHTML = "";
    let activeDaysCount = 0;

    SYLLABUS_DATA.forEach((week, i) => {
      const isWeekDone = week.days.every(d => appState.isTaskCompleted(d.id));
      const hasSomeDone = week.days.some(d => appState.isTaskCompleted(d.id));

      const cell = document.createElement("div");
      cell.className = "heatmap-cell";
      cell.title = `Week ${week.weekNum}: ${week.title}`;

      if (i === 0) cell.classList.add("active-today");

      if (isWeekDone) {
        cell.classList.add("status-done");
        activeDaysCount++;
      } else if (hasSomeDone) {
        cell.classList.add("status-partial");
        activeDaysCount++;
      }

      this.heatmapContainer.appendChild(cell);
    });

    this.heatmapTotalDone.textContent = `${activeDaysCount} active weeks in roadmap`;
  }

  renderWeeks() {
    this.weeksContainer.innerHTML = "";

    const filter = appState.state.activeFilter;
    const phaseFilter = appState.state.activePhase;
    const query = appState.state.searchQuery;

    let renderedCount = 0;

    SYLLABUS_DATA.forEach(week => {
      // Phase Filter
      if (phaseFilter !== "all" && week.phase !== parseInt(phaseFilter, 10)) {
        return;
      }

      // Calculate week task statuses
      const totalDays = week.days.length;
      const completedDays = week.days.filter(d => appState.isTaskCompleted(d.id)).length;
      const weekPct = Math.round((completedDays / totalDays) * 100);
      const isWeekDone = completedDays === totalDays;

      // Filter Tab matching
      if (filter === "done" && !isWeekDone) return;
      if (filter === "pending" && isWeekDone) return;
      if (filter === "this-week" && week.weekNum !== 1 && completedDays === 0) return;

      // Search Query Matching
      let matchingDays = week.days;
      if (query) {
        matchingDays = week.days.filter(day => {
          const matchTitle = day.title.toLowerCase().includes(query);
          const matchCode = day.dayCode.toLowerCase().includes(query);
          const matchTags = day.tags.some(t => t.toLowerCase().includes(query));
          const matchWeek = week.title.toLowerCase().includes(query);
          const matchStudy = (day.study || "").toLowerCase().includes(query);
          const matchBuild = (day.build || "").toLowerCase().includes(query);
          return matchTitle || matchCode || matchTags || matchWeek || matchStudy || matchBuild;
        });

        if (matchingDays.length === 0) return;
      }

      renderedCount++;

      // Create Accordion Element
      const accordion = document.createElement("div");
      accordion.className = `week-accordion ${appState.state.openWeeks[week.weekNum] ? 'open' : ''}`;

      accordion.innerHTML = `
        <div class="week-header" data-week="${week.weekNum}">
          <div class="week-header-left">
            <span class="week-badge">${week.badge}</span>
            <div>
              <div class="phase-tag">${week.phaseName} • Starts ${week.startDate}</div>
              <h3 class="week-title">Week ${week.weekNum}: ${week.title}</h3>
            </div>
          </div>
          <div class="week-header-right">
            <div class="week-progress-wrap">
              <div class="week-progress-mini">
                <div class="week-progress-fill" style="width: ${weekPct}%;"></div>
              </div>
              <span class="week-count">${completedDays}/${totalDays} (${weekPct}%)</span>
            </div>
            <svg class="accordion-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 12 15 18 9"></polyline>
            </svg>
          </div>
        </div>
        
        <div class="week-body">
          <div class="daily-modules-grid">
            ${matchingDays.map(day => this.createDailyCardHTML(day)).join('')}
          </div>
        </div>
      `;

      // Accordion Toggle Click
      const headerEl = accordion.querySelector(".week-header");
      headerEl.addEventListener("click", () => {
        accordion.classList.toggle("open");
        appState.state.openWeeks[week.weekNum] = accordion.classList.contains("open");
        appState.saveState();
      });

      // Checkbox Event Listeners inside body
      accordion.querySelectorAll(".custom-checkbox").forEach(chk => {
        chk.addEventListener("change", (e) => {
          e.stopPropagation();
          const dayId = e.target.dataset.dayId;
          appState.toggleTask(dayId);
          
          this.renderStats();
          this.renderHeatmap();
          this.renderWeeks();
          
          if (appState.isTaskCompleted(dayId)) {
            this.showToast("Task completed! Keep pushing! 🔥");
          }
        });
      });

      this.weeksContainer.appendChild(accordion);
    });

    if (renderedCount === 0) {
      this.weeksContainer.innerHTML = `
        <div class="card" style="text-align: center; padding: 40px; color: var(--text-muted);">
          <h3>No matching modules found</h3>
          <p>Try clearing your search query or switching filters.</p>
        </div>
      `;
    }
  }

  createDailyCardHTML(day) {
    const isCompleted = appState.isTaskCompleted(day.id);
    
    const tagsHTML = day.tags.map(tag => `<span class="tag-pill">#${tag}</span>`).join('');
    
    const linksHTML = day.resources.map(link => `
      <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="resource-link">
        ${link.label}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
          <polyline points="15 3 21 3 21 9"></polyline>
          <line x1="10" y1="14" x2="21" y2="3"></line>
        </svg>
      </a>
    `).join('');

    const studyBox = day.study ? `
      <div class="detail-section-box">
        <div class="detail-section-title title-study">📖 WHAT TO STUDY</div>
        <p>${day.study}</p>
      </div>
    ` : '';

    const buildBox = day.build ? `
      <div class="detail-section-box">
        <div class="detail-section-title title-build">🛠️ WHAT TO BUILD / PRACTICE</div>
        <p>${day.build}</p>
      </div>
    ` : '';

    const masteryGateBox = day.masteryGate ? `
      <div class="mastery-gate-box">
        <div class="mastery-gate-title">⚡ MASTERY GATE</div>
        <p>${day.masteryGate}</p>
      </div>
    ` : '';

    return `
      <div class="daily-card ${isCompleted ? 'completed' : ''}">
        <label class="custom-checkbox-wrap" onclick="event.stopPropagation();">
          <input type="checkbox" class="custom-checkbox" data-day-id="${day.id}" ${isCompleted ? 'checked' : ''}>
          <svg class="checkbox-check-icon" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="3">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </label>

        <div class="daily-content">
          <div class="daily-header">
            <span class="day-badge">${day.dayCode}</span>
            <h4 class="daily-title">${day.title}</h4>
            <span class="daily-hours">⏱ ${day.hours}h</span>
          </div>

          <div class="tags-list">
            ${tagsHTML}
          </div>

          ${studyBox}
          ${buildBox}
          ${masteryGateBox}

          <div class="links-list">
            ${linksHTML}
          </div>
        </div>
      </div>
    `;
  }

  showToast(message) {
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<span>⚡</span> ${message}`;
    this.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateX(100%)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
}

// 5. INITIALIZE APPLICATION
document.addEventListener("DOMContentLoaded", () => {
  window.ui = new UIController();
});
