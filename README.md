# 🚀 AI/ML Engineer Tracker — 20 Weeks Roadmap

> A high-performance, interactive single-page web application designed to guide aspiring AI/ML Engineers through an intensive, end-to-end 20-week mastery roadmap—from Python & Mathematics fundamentals to Deep Learning, Transformers, RAG Applications, MLOps, and job offer negotiations.

[![Live Demo](https://img.shields.io/badge/🌐_Live_Website-https%3A%2F%2Fskill--improvement--web.vercel.app%2F-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://skill-improvement-web.vercel.app/)
![AI/ML Tracker Banner](https://img.shields.io/badge/Status-Active-gold?style=for-the-badge&logo=pytorch)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

🌐 **Live Deployed Application**: [https://skill-improvement-web.vercel.app/](https://skill-improvement-web.vercel.app/)

---

## ✨ Features

- **📖 20-Week Production-Grade Curriculum**: 120 detailed daily learning modules complete with specific study objectives, hands-on build projects, Mastery Gate checkpoints, and curated resource links.
- **⏱️ Integrated Focus Timer**: Built-in Deep Work Pomodoro timer with quick preset chips (`+25m`, `+50m`, `+90m`), real-time logging, and daily hours accumulator.
- **📊 Real-time Stats & Analytics**: Live tracking for completed days, finished weeks, total logged deep work hours, active streak counter, and percentage breakdown across all 4 roadmap phases.
- **🔥 Activity Heatmap Grid**: Visual 20-week progress grid tracking active study weeks and completed milestones.
- **🔍 Instant Topic Search & Smart Filters**: Search across topics, tags, build projects, or filter by phase (`Phase 1` through `Phase 4`) and module completion status (`Pending`, `Done`, `This Week`).
- **🎨 Premium Luxury Design System**: Sleek dark-mode aesthetic styled with curated Gold (`#ffd700`) & Orange (`#ff7700`) accents, high-contrast typography, and smooth CSS micro-interactions.
- **💾 100% Client-Side Local Persistence**: All progress, open week states, timer logs, and active streaks are automatically saved in the browser's `localStorage` (no backend or database required).

---

## 🗺️ Curriculum Roadmap Overview

| Phase | Duration | Core Focus Areas |
| :--- | :--- | :--- |
| **Phase 1: Python & Math Foundations** | Weeks 1 – 4 | Python 3 OOP, NumPy, Pandas, Linear Algebra, Calculus, Statistics, Matplotlib/Seaborn EDA, First ML Model (Linear/Logistic Regression) & Streamlit deployment. |
| **Phase 2: Core ML + NLP** | Weeks 5 – 8 | Decision Trees, Random Forests, XGBoost, Cross-Validation, Hyperparameter Tuning, K-Means, PCA, TF-IDF, Sentiment Analysis, MLflow setup & End-to-End Capstone Project. |
| **Phase 3: Deep Learning & Transformers** | Weeks 9 – 12 | PyTorch Tensors, Neural Networks, Backpropagation, CNNs (ResNet), RNNs/LSTMs, Self-Attention (Q, K, V), Hugging Face Transformers & NanoGPT from scratch. |
| **Phase 4: MLOps + LLM Apps + Career** | Weeks 13 – 20 | FastAPI `/predict` inference API, Docker multi-stage builds, GitHub Actions CI/CD, Evidently AI drift monitoring, LangChain, RAG pipelines, ChromaDB vector search, System Design, STAR behavioral prep, ATS Resume optimization, and 150+ job application strategy. |

---

## 💻 Tech Stack

- **Frontend Core**: Vanilla HTML5 & JavaScript (ES6+ Class-based OOP Architecture)
- **Styling & Theme**: Vanilla CSS3 using CSS Custom Properties (`:root` variables), CSS Grid, and Flexbox
- **Persistence**: HTML5 Web Storage API (`localStorage`)
- **Typography**: Google Fonts (*Inter* & *JetBrains Mono*)

---

## 🚀 Quickstart & Local Setup

No external dependencies, build tools, or `npm install` required!

### Method 1: Direct Browser Launch
Simply double-click `index.html` or drag it into any modern web browser (Chrome, Firefox, Edge, Safari).

### Method 2: Local HTTP Server (Recommended)
Using Python's built-in HTTP server:

```bash
# Clone or navigate to the project directory
cd "project 1"

# Start local server on port 8080
python -m http.server 8080
```
Open your browser and navigate to: **`http://localhost:8080/`**

---

## 📁 Project Structure

```
project 1/
├── index.html        # Main HTML document with header, sidebar widgets, and accordions layout
├── styles.css        # Comprehensive design system, dark mode variables, cards, and responsive rules
├── app.js            # Syllabus dataset (Weeks 1-20), AppState manager, FocusTimer, & UI Controller
└── README.md         # Documentation & Quickstart Guide
```

---

## 🎯 How to Use the Tracker

1. **Daily Focus**: Select your active week accordion and view the day's study objective and build task.
2. **Deep Work Timer**: Click **Start** on the Focus Timer widget or add preset minutes (`+25m`, `+50m`, `+90m`). When done, click **Log** to record your deep work hours.
3. **Mastery Gate**: Test your understanding against the day's Mastery Gate question before marking the daily module checkbox.
4. **Track Progress**: Watch your Overall Progress percentage, phase bars, and Activity Heatmap update in real time.

---

## 📝 License

Distributed under the **MIT License**. Free for personal and educational use.

*Built for ambitious engineers scaling to 15+ LPA AI/ML roles.* ⚡
