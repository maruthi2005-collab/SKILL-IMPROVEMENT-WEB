# ⚡ Skillora — AI/ML Learning & Career Preparation Platform

> An interactive, zero-build single-page web application guiding aspiring AI/ML Engineers through a structured **20-week, 120-module** mastery roadmap—combining daily study & build tasks, an integrated Focus Timer, curated AI/ML Project Labs with real GitHub repositories, interview preparation, mock interviews, quizzes, career tracking, and progress analytics.

🌐 **Live Deployed Application**: [https://skill-improvement-web.vercel.app/](https://skill-improvement-web.vercel.app/)  
📦 **GitHub Repository**: [https://github.com/maruthi2005-collab/SKILLORA](https://github.com/maruthi2005-collab/SKILLORA)

---

## ✨ Key Features

- **📊 Overview Dashboard (`#overview`)**: Live progress metrics, Continue Learning card pointing to your next incomplete module, interactive current-week schedule, 20-week × 6-day module activity heatmap, phase progress breakdown, and dismissible focus widgets.
- **🗺️ 20-Week Learning Roadmap (`#roadmap`)**: 120 daily learning modules across 4 phases with study objectives, hands-on build exercises, Mastery Gate checkpoints, curated resource links, status filters (`All Weeks`, `This Week`, `Pending`, `Done`), phase filter cards/chips (`P1`–`P4`), instant topic search, `Expand All` / `Collapse All`, and lesson bookmarks.
- **📖 Interactive Lesson View (`#my-learning`)**: Dedicated lesson reader with sticky table of contents, study & build guides, Mastery Gate self-check, curated resources, auto-saved personal notes, and Previous/Next navigation across all 120 days.
- **🎬 In-App Video Player Screen**: Tapping any YouTube video or playlist link inside the Roadmap or Lesson View plays it directly inside Skillora's 16:9 Video Theater modal (with a module video queue switcher and one-click lesson completion), avoiding external tab/app redirects.
- **🧪 AI/ML Project Lab (`#projects`)**: 7 end-to-end portfolio blueprints spanning Regression, NLP Sentiment, Customer Churn + FastAPI, PyTorch CNN Transfer Learning, Mini GPT from Scratch, Hybrid RAG, and MLOps Drift Monitoring—complete with verified GitHub repositories, Kaggle/Torchvision datasets, official docs, quickstart commands, implementation checklists, and personal project URL tracking.
- **🧠 Interview Preparation Center (`#interview-prep`)**: Curated Q&A bank across Machine Learning, Python, Deep Learning, NLP & GenAI, SQL & Stats, and HR Behavioral with reveal/hide answers, bookmarks, and revision/mastery tracking.
- **🎙️ Mock Interview Session (`#mock-interviews`)**: Configurable timed technical and behavioral interview practice sessions with countdown timer, structured response editor, and saved session summaries.
- **✅ Assessments & Quiz Center (`#assessments`)**: Phase checkpoint quizzes with question navigator, flag-for-review, instant grading with explanations, and saved score history.
- **💼 Career Preparation & Job Tracker (`#career`)**: Dynamic job readiness score, resume & portfolio checklist, and an interactive job application pipeline tracker.
- **📈 Analytics & Progress (`#analytics`)**: Timeframe filters (`W1–W4`, `W1–W10`, `20w Full`), weekly completed-hours bar chart, 20-week completion grid, phase mastery bars, and milestone achievements.
- **🔖 Bookmarks & Notes (`#bookmarks`)**: Unified workspace for bookmarked lessons, saved interview Q&As, and personal Markdown study notes.
- **⏱️ Persistent Focus Timer**: Always-accessible sidebar timer with `+25m`, `+50m`, and `+90m` quick-add presets, `START` / `PAUSE` / `RESUME` / `RESET` controls, `LOG` to record deep-work hours into daily logs, and live header status (`READY` / `FOCUSING` / `PAUSED`).
- **⚙️ Settings, Theme & Backup (`#settings`)**: Dark obsidian & light theme toggle, `⌘K` / `Ctrl+K` quick command palette, learner profile & daily hour goals, and JSON export/import backup—all stored client-side in `localStorage` (`AIML_TRACKER_STATE_V4`).

---

## 🗺️ 20-Week Curriculum Overview

| Phase | Duration | Focus Areas |
| :--- | :--- | :--- |
| **Phase 1: Python + Mathematics** | Weeks 1 – 4 (24 modules) | Python 3, Lists/Dicts, NumPy, Pandas, Linear Algebra, Calculus, Gradient Descent, Statistics, Bayes' Theorem, Matplotlib/Seaborn EDA, Linear & Logistic Regression from scratch, Scikit-learn, and Streamlit deployment. |
| **Phase 2: Core ML + NLP** | Weeks 5 – 8 (24 modules) | Decision Trees, Random Forests, XGBoost, Hyperparameter Tuning, K-Means, PCA, Tokenization, TF-IDF, Sentiment Analysis, MLflow experiment tracking, Capstone project, SQL, and ML interview prep. |
| **Phase 3: Deep Learning** | Weeks 9 – 12 (24 modules) | PyTorch Tensors, Autograd, Neural Networks, Backpropagation, CNNs & ResNet Transfer Learning, RNNs/LSTMs, Self-Attention, Hugging Face Transformers, and NanoGPT from scratch. |
| **Phase 4: MLOps + Jobs** | Weeks 13 – 20 (48 modules) | FastAPI `/predict` services, Docker multi-stage builds, GitHub Actions CI/CD, Evidently AI drift monitoring, LangChain, RAG pipelines, ChromaDB vector search, ML System Design, STAR behavioral prep, ATS Resume, and job applications. |

---

## 💻 Tech Stack

- **Frontend**: Vanilla HTML5, CSS3, and ES6+ JavaScript (Class-based OOP architecture + hash router)
- **Design System**: Dark-first obsidian & light-mode CSS custom properties (`#0B0D12`, `#11151D`, `#171C27`, `#5B8CFF`, `#35D6E8`), *Red Hat Text*, *Radio Canada Big*, *Source Code Pro*, and *Material Symbols Outlined*
- **Persistence**: Browser `localStorage` under `AIML_TRACKER_STATE_V4` (with JSON export/import)

---

## 🚀 Quickstart & Local Setup

No external build tools, package managers, or backend servers required.

### Option 1: Local HTTP Server (Recommended for Video Embeds)
```bash
# Clone the repository
git clone https://github.com/maruthi2005-collab/SKILLORA.git
cd SKILLORA

# Start a local static server on port 8080
python -m http.server 8080
```
Then open **`http://localhost:8080/`** in your browser.

### Option 2: Direct Browser Launch
Open `index.html` directly in any modern browser *(note: embedded YouTube playback requires serving over `http://` or `https://`)*.

---

## 📁 Project Structure

```text
SKILLORA/
├── index.html          # App shell: collapsible sidebar, top bar, command palette, video player modal, Focus Timer
├── styles.css          # Skillora design tokens (dark & light themes), components, and responsive layouts
├── syllabus-data.js    # Complete 20-week, 120-module curriculum dataset and motivational quotes
├── platform-data.js    # AI/ML Project Labs (with GitHub repos/datasets/docs), Interview Q&As, Quizzes, and Resume checklist
├── app.js              # AppState (localStorage V4), FocusTimer, in-app video modal, hash router, and all 11 page views
└── README.md           # Project documentation and setup guide
```

---

## 📝 License

Distributed under the **MIT License**. Free for personal and educational use.
