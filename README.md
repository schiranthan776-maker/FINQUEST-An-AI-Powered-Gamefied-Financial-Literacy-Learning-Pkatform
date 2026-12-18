# 🌟 FinQuest — AI-Powered Gamified Financial Literacy Platform
> **MCA Final Project (2026) | Master of Computer Applications**
> **Category:** Full-Stack Web Development, Educational Gamification, Machine Learning & Financial Technology

---

## 📌 Executive Overview
**FinQuest** is a production-ready, interactive financial education platform engineered to teach young adults how money works in real life, with particular focus on Indian regulatory frameworks (**Reserve Bank of India (RBI)**, **SEBI**, **NPCI**, **IRDAI**, **PFRDA**, and **Income Tax Department** for FY 2026-27).

Inspired by the pedagogical engagement and habit-forming mechanics of Duolingo, FinQuest features **100% original branding, character design, procedural Web Audio sound synthesis, vector artwork, and localized financial content**.

---

## 🚀 Key System Features

### 1. 🎓 The Mandatory 5-Step Pedagogical Loop
FinQuest enforces structured teaching before testing — lessons **never** open directly on an exam:
- **Step 1: Lesson Introduction**: Displays learning objectives, difficulty level, duration, and XP/Gem rewards.
- **Step 2: Concept Flashcards**: 3D flip cards with definitions, real-world examples, key takeaways, voice narration, and review flagging.
- **Step 3: Multi-Scene Animated Video Explainer**: An interactive video-style explainer player with play/pause, scene progress dots, captions, visual diagrams, and audio narration.
- **Step 4: Interactive Practice Drill**: Quick scenario warm-up drill with instant feedback before the quiz.
- **Step 5: High-Contrast Quiz Engine**: Scenario & calculation questions with combo multipliers, heart deductions, detailed feedback, and official regulatory citations.

### 2. 🧮 Comprehensive Financial Calculators Suite (7 Tools)
Built-in interactive calculators with live slider and numeric inputs:
1. **50/30/20 Budget Planner**: Needs, wants, and savings surplus allocation.
2. **SIP Wealth Compounder**: Monthly investment, expected return %, future value, and wealth gain.
3. **Loan EMI Calculator**: Reducing-balance monthly EMI, total interest, and total repayment.
4. **Compound Interest Calculator**: Compounding frequency (monthly to annual) and maturity value.
5. **Inflation Calculator**: Future replacement cost and eroded purchasing power.
6. **Emergency Fund Calculator**: Target safety cushion (3–12 months) and funding progress tracker.
7. **Net Worth Calculator**: Balance sheet of assets versus liabilities with financial health ratio.

### 3. 🤖 AI Finance Knowledge Tutor
A responsive knowledge assistant built on `datasets/financial_knowledge_base.json` covering 18 foundational financial areas with concrete examples, official citations, voice narration, and lesson recommendations.

### 4. 🧠 Adaptive Machine Learning Recommendation Engine
- **Framework**: Python 3.11, Scikit-Learn, Pandas, NumPy.
- **Algorithms**: TF-IDF Feature Extraction + Cosine Similarity Matrix + Unsupervised K-Nearest Neighbors (KNN).
- **Execution**: Evaluates learner accuracy, detects weak concepts (< 70% accuracy), and personalizes subsequent lesson suggestions with explainable reasoning badges.
- **CLI Utility**: Command-line interface (`ml_engine/recommend_cli.py`) for live viva demonstration.

### 5. 🎮 Rich Gamification Ecosystem
- **XP, Gems & Hearts**: 5 hearts with refill options in the Gem shop.
- **Streaks**: Persistent daily streak tracking with consumable streak freezes.
- **Daily Quests**: Dynamic objectives awarding bonus gems.
- **12 Achievement Badges**: Unlocks for first lesson, perfect scores, streaks, world completion, and scam defense.
- **Diamond League Leaderboard**: Weekly XP rank tournament with clearly identified demo data.
- **Finny the Owl Mascot**: Original procedural SVG mascot with responsive moods (happy, excited, thinking, celebrate, sad) and outfits (scholar, banker).

### 6. 🔊 Procedural Web Audio Synthesizer & Narration
- Uses the native **W3C Web Audio API** to generate procedural clicks, correct chords, buzzer sounds, combo scale chimes, and victory fanfares without latency or audio file copyright issues.
- Native **Web Speech API** text-to-speech narration for all flashcards, video scenes, and tutor dialogues.

---

## 🛠️ Technology Stack
- **Frontend SPA**: React 19.2.8, Vite 8.3.0, Lucide Icons, Canvas Confetti
- **Styling**: Vanilla CSS3 design system with tactile 3D buttons and high-contrast WCAG-compliant answer states
- **ML Subsystem**: Python 3.11, Scikit-Learn, Pandas, NumPy
- **Persistence**: Hybrid local-first (`localStorage`) with plug-and-play Supabase PostgreSQL cloud sync (`supabase_schema.sql`)

---

## ⚡ Quick Start & Run Instructions

### 1. Prerequisites
- Node.js (v18 or higher)
- Python (v3.9 or higher with `pip install pandas numpy scikit-learn`)

### 2. Run the Web Application
```powershell
# In the finquest directory:
npm install
npm run dev
```
Open your browser at: **`http://localhost:5173`**

### 3. Run the Production Build
```powershell
npm run build
npm run preview
```

### 4. Retrain & Test the Machine Learning Subsystem
```powershell
# 1. Train the KNN & Cosine recommender:
python ml_engine/train_recommender.py

# 2. Test CLI recommendation for a weak concept:
python ml_engine/recommend_cli.py --weak "Compound Interest"

# 3. Test CLI recommendation for completed modules:
python ml_engine/recommend_cli.py --completed "What is Money?,Needs vs Wants"
```

---

## 🎯 How to Demonstrate FinQuest Tomorrow (Viva Presentation Guide)

1. **Dashboard & Path Navigation**:
   - Show the Duolingo-style snake learning path with lesson crowns and the animated mascot Finny.
   - Switch worlds using the header dropdown (Money Basics, Saving & Banking, Investing, Credit & Debt, Taxes & Laws, Insurance).
2. **The 5-Step Teaching Loop**:
   - Click any lesson (e.g., *Compound Interest Magic*).
   - **Step 1**: Show the Lesson Intro Card with learning objectives, duration, and rewards. Click "Listen Overview".
   - **Step 2**: Show Concept Flashcards. Tap to 3D flip, click "Listen Audio", and flag a card for review.
   - **Step 3**: Show the Multi-Scene Video Explainer Player. Demonstrate play/pause, next scene, progress dots, and voice narration.
   - **Step 4**: Complete the interactive scenario warm-up drill and observe positive feedback.
   - **Step 5**: Complete the Quiz. Point out the **crystal-clear, high-contrast answer button text**, combo streak animations, and official source stamps. Show the confetti celebration and rewards summary on completion.
3. **Financial Calculators**:
   - Switch to the **Calculators** tab.
   - Demonstrate the **SIP Wealth Compounder** and **Loan EMI Calculator** using live sliders.
   - Show the **Emergency Fund Calculator** progress bar and **Net Worth Calculator**.
4. **AI Finance Tutor**:
   - Switch to the **AI Tutor** tab.
   - Click a quick chip like *"What is Section 87A rebate?"* or *"What are UPI PIN golden rules?"*.
   - Show the source citation stamp and click the speech button to hear the spoken explanation.
5. **Machine Learning Demonstration**:
   - Open a terminal and run `python ml_engine/recommend_cli.py --weak "Compound Interest"`.
   - Explain the K-Nearest Neighbors (KNN) cosine similarity formulation and how it informs the React frontend recommendation badge on the learning map.
6. **Regulatory Source Registry**:
   - Click the blue shield icon in the top header to display the **Regulatory Verification Registry** citing RBI, SEBI, NPCI, IRDAI, PFRDA, and Income Tax Department standards.

---

## 📁 Repository Structure
```
finquest/
├── datasets/
│   └── financial_knowledge_base.json   # 12+ verified regulatory knowledge entries
├── docs/
│   ├── PROJECT_OVERVIEW.md             # MCA Problem statement & objectives
│   ├── SYSTEM_ARCHITECTURE.md          # Architecture & dataflow Mermaid diagrams
│   ├── DATABASE_DESIGN.md              # ER diagrams & schema specifications
│   ├── ML_METHODOLOGY.md               # Scikit-learn KNN math & feature pipeline
│   ├── TESTING.md                      # Build logs & formula proof tests
│   ├── FINANCIAL_CONTENT_SOURCES.md    # Official RBI, SEBI, NPCI, IRDAI citations
│   ├── DUOLINGO_RESEARCH.md            # Gamification behavioral psychology research
│   └── FINQUEST_DIFFERENTIATION.md     # Intellectual property & mascot design
├── ml_engine/
│   ├── generate_interactions_dataset.py# Synthetic learner interaction generator
│   ├── train_recommender.py            # Model training & JSON exporter
│   ├── recommend_cli.py                # CLI inference demonstration tool
│   ├── user_learning_interactions.csv  # 3,351 training records
│   ├── lesson_features.csv             # 23 lesson feature vectors
│   └── lesson_embeddings.json          # Exported similarity & KNN matrix
├── src/
│   ├── components/
│   │   ├── Navigation.jsx              # Responsive header, sidebar, & bottom nav
│   │   ├── DuolingoPath.jsx            # Serpentine map with crowns & gift chests
│   │   ├── LessonIntroView.jsx         # Step 1: Objectives & rewards
│   │   ├── FlashcardsView.jsx          # Step 2: 3D flip flashcards & review tag
│   │   ├── VideoSceneView.jsx          # Step 3: Multi-scene video explainer player
│   │   ├── PracticeActivityView.jsx    # Step 4: Scenario warm-up drill
│   │   ├── QuizEngine.jsx              # Step 5: High-contrast quiz & feedback
│   │   ├── Calculators.jsx             # 7 interactive financial calculators
│   │   ├── FinanceTutor.jsx            # Semantic AI Knowledge Base Tutor
│   │   ├── LeaderboardView.jsx         # Diamond League with demo tags
│   │   ├── QuestsView.jsx              # Dynamic daily quests & 12 badges
│   │   ├── ShopView.jsx                # Streak freezes, hearts, & mascot outfits
│   │   ├── SourceRegistry.jsx          # Regulatory compliance modal
│   │   └── Mascot.jsx                  # Procedural SVG mascot (Finny the Owl)
│   ├── data/
│   │   ├── curriculum.js               # Multi-world source-backed lesson curriculum
│   │   ├── achievements.js             # Quests, badges, shop items, & bots
│   │   └── lesson_embeddings.json      # Bundled ML embeddings for client inference
│   ├── services/
│   │   ├── mlEngine.js                 # Client-side adaptive recommender
│   │   ├── soundEngine.js              # Procedural Web Audio synthesizer & speech
│   │   └── supabaseClient.js           # Hybrid local/cloud database bridge
│   ├── App.jsx                         # Root application state & router
│   ├── index.css                       # Tactile 3D design system & high-contrast styles
│   └── main.jsx                        # React 19 entry point
├── supabase_schema.sql                 # PostgreSQL DDL schema & RLS policies
├── .env.example                        # Optional Supabase credentials template
└── README.md                           # Main project presentation documentation
```

---

## 🔒 Cloud Configuration & Fallback
- **Local-First Fallback**: FinQuest requires **zero** external API keys or cloud credentials to run. All progress, XP, streak, and quiz stats persist in browser storage.
- **Optional Supabase Setup**: If desired, copy `.env.example` to `.env` and fill in `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Execute `supabase_schema.sql` in your Supabase SQL Editor to enable cloud PostgreSQL syncing.

---

## 🎓 Academic Declaration
*This project was developed for the Master of Computer Applications (MCA) Degree (Year 2026). It combines modern full-stack web engineering, human-computer interaction, machine learning recommendation systems, and fintech regulatory compliance.*
