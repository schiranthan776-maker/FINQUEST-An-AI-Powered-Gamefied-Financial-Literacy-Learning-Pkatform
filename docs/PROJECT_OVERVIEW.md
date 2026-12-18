# FinQuest: AI-Powered Gamified Financial Literacy Platform
## MCA Final Project Overview (2026)

---

### 1. Executive Summary & Problem Statement
Financial illiteracy is an acute societal challenge among Indian college students and young adults entering the workforce. Despite exponential adoption of digital payment systems such as the Unified Payments Interface (UPI), over 75% of Indian youth lack fundamental comprehension of:
- Compound interest mechanics versus reducing-balance debt
- Inflation's erosion of purchasing power
- Credit score (CIBIL) factors and revolving credit card interest traps (36–42% APR)
- Direct taxation regimes (Section 115BAC vs Old Regime, Section 87A rebate, capital gains)
- Statutory safety nets (e.g., DICGC ₹5 Lakh deposit insurance) and cyber payment scam prevention

Traditional financial education remains dry, text-heavy, theoretical, and inaccessible. Conversely, hyper-gamified learning apps (such as Duolingo) have proven that bite-sized, interactive, tactile pedagogical feedback loops dramatically increase engagement and knowledge retention.

**FinQuest** bridges this gap. It is an original, mobile-first, AI-driven gamified financial education platform specifically calibrated to Indian regulatory frameworks (RBI, SEBI, NPCI, IRDAI, PFRDA, and Income Tax Department).

---

### 2. Project Objectives
1. **Source-Backed Curriculum**: Deliver structured learning worlds with 100% verified, date-stamped regulatory content.
2. **Pedagogical 5-Step Loop**: Enforce structured teaching before testing:
   - Step 1: Lesson Introduction (Objectives & Rewards)
   - Step 2: Concept Flashcards with audio and review tagging
   - Step 3: Multi-Scene Animated Video Explainer Player
   - Step 4: Interactive Practice Drill
   - Step 5: High-Contrast Quiz with detailed feedback and source citations
3. **Adaptive Machine Learning Engine**: Implement a Scikit-Learn recommendation engine using TF-IDF, Cosine Similarity, and K-Nearest Neighbors (KNN) to analyze learner accuracy, identify weak conceptual areas, and personalize subsequent learning paths.
4. **Accessible Suite of Financial Calculators**: Provide 7 working, validated interactive calculators (Budgeting, SIP Wealth, Loan EMI, Compound Interest, Inflation, Emergency Fund, and Net Worth).
5. **AI Finance Tutor**: Provide a responsive semantic-search knowledge assistant covering 18 foundational topics with real-world examples and Web Speech audio narration.
6. **Robust Gamification**: Implement XP, Gems, Hearts, Daily Streaks, 12 Achievement Badges, and Diamond League Leaderboards.

---

### 3. Existing vs. Proposed System

| Feature | Existing Systems (Textbooks/Portals) | FinQuest Proposed System |
| :--- | :--- | :--- |
| **Pedagogical Flow** | Dense, passive reading | Interactive 5-Step Active Learning Loop |
| **Visual Engagement** | Static PDFs / generic tables | Tactile 3D UI, SVG animated mascot, confetti, progress animations |
| **Audio Accessibility**| None | Web Audio synthesizer + Web Speech API narration |
| **Personalization** | One-size-fits-all static syllabus | ML-driven KNN & Cosine Similarity adaptive recommender |
| **Indian Regulations**| Fragmented or outdated | Verified against RBI, SEBI, NPCI, IRDAI, & FY 2026-27 Tax Code |
| **Practical Utilities**| None | 7 live interactive financial calculators |
| **Tutor Support** | Unresponsive / expensive | Embedded rule-based and knowledge-base AI Tutor |

---

### 4. System Scope & Core Modules
1. **Curriculum Engine**: Multi-world snake path with sequential lesson unlocks and crown badges.
2. **Pedagogy Player**: Interactive modal hosting Introduction, Flashcards, Video Explainer, Drill, and Quiz.
3. **Sound & Narration Manager**: Web Audio API oscillator synthesis + Web Speech API speech synthesis.
4. **Financial Calculators Suite**: Real-time slider and numeric input calculations with visual feedback.
5. **AI Finance Tutor**: Semantic matching engine querying `datasets/financial_knowledge_base.json`.
6. **Machine Learning Service**: Python training pipeline + JSON bundle inference in `src/services/mlEngine.js`.
7. **Storage & Cloud Bridge**: Hybrid local-first persistence (`localStorage`) with optional Supabase PostgreSQL sync.
