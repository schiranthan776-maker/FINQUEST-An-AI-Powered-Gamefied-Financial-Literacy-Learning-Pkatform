# FinQuest: System Architecture & Technical Specifications

---

### 1. High-Level Architecture Diagram

```mermaid
graph TD
    Client[React 19 + Vite Frontend SPA]
    
    subgraph UI & Experience Layer
        Nav[Navigation Header & Sidebar]
        Path[DuolingoPath Snake Learning Map]
        Player[5-Step Pedagogical Lesson Player]
        Calc[Financial Calculators Suite]
        Tutor[AI Finance Knowledge Tutor]
        Gamify[Leaderboard, Quests, Shop, Profile]
    end

    subgraph Audio & Accessibility Engine
        AudioSyn[Web Audio API Synthesizer]
        SpeechSyn[Web Speech API Narration Engine]
    end

    subgraph Data & Persistence Layer
        LocalStore[Local-First LocalStorage Buffer]
        Supa[Supabase PostgreSQL & Auth Client]
        KB[Financial Knowledge Base Dataset]
    end

    subgraph Machine Learning Subsystem
        PyTrain[Python ML Training Pipeline]
        Embeds[lesson_embeddings.json]
        JSEngine[mlEngine.js Adaptive Recommender]
    end

    Client --> Nav
    Client --> Path
    Client --> Player
    Client --> Calc
    Client --> Tutor
    Client --> Gamify

    Player --> AudioSyn
    Player --> SpeechSyn
    Tutor --> SpeechSyn

    Client --> LocalStore
    Client --> Supa
    Tutor --> KB

    PyTrain --> Embeds
    Embeds --> JSEngine
    JSEngine --> Path
```

---

### 2. Component Hierarchy & Data Flow

```mermaid
sequenceDiagram
    autonumber
    actor Learner as User
    participant Path as DuolingoPath View
    participant ML as mlEngine.js
    participant App as App.jsx Core State
    participant Intro as Step 1: LessonIntroView
    participant Flash as Step 2: FlashcardsView
    participant Video as Step 3: VideoSceneView
    participant Drill as Step 4: PracticeActivityView
    participant Quiz as Step 5: QuizEngine
    participant Sound as SoundEngine

    Learner->>Path: Clicks target lesson node
    Path->>Sound: playClick() + speech synthesis
    Path->>App: handleStartLesson(title)
    App->>Intro: Render Step 1 Intro Card
    Learner->>Intro: Clicks "Start Lesson"
    Intro->>Flash: Transition to Step 2 Flashcards
    Learner->>Flash: Flips cards, listens to audio
    Flash->>Video: Transition to Step 3 Video Explainer
    Learner->>Video: Plays interactive animated scenes
    Video->>Drill: Transition to Step 4 Practice Drill
    Learner->>Drill: Solves scenario warm-up question
    Drill->>Quiz: Transition to Step 5 Quiz Engine
    Learner->>Quiz: Answers MCQ / TF / Word Bank / Matching
    Quiz->>Sound: playCorrect() / playWrong() + heart update
    Quiz->>App: handleFinishQuiz(xp, gems, score)
    App->>ML: Updates quizStats & requests next recommendation
    App->>Path: Return to Learning Map with celebratory confetti
```

---

### 3. Technology Stack Breakdown

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | React | 19.2.8 | Declarative component UI & reactive state management |
| **Build Tool & Bundler** | Vite | 8.3.0 | Ultra-fast HMR and optimized production bundling |
| **Icons & UI Symbols** | Lucide React | 1.47.0 | Clean, accessible vector icons |
| **Visual FX** | Canvas Confetti | 1.9.4 | Victory celebrations and crown unlocks |
| **Audio Synthesizer** | Web Audio API | Native W3C | Real-time procedural tone generation (no audio file latency) |
| **Voice Narration** | Web Speech API | Native W3C | Native text-to-speech engine for flashcards and tutor |
| **ML Engine (Backend)** | Python, Scikit-Learn, Pandas | 3.11 / 1.4+ | Dataset generation, feature engineering, KNN modeling |
| **Cloud Database (Optional)**| Supabase (PostgreSQL) | v2.0+ | User profiles, progress sync, RLS security policies |
| **Styling & Design System** | Vanilla CSS3 | Custom tokens | Responsive design, high-contrast states, 3D tactile buttons |

---

### 4. Audio Synthesis Architecture (`src/services/soundEngine.js`)
Rather than relying on bulky `.mp3` files that fail under browser autoplay policies or network latency, FinQuest implements a lightweight programmatic synthesizer using the **W3C Web Audio API**:
- **`playCorrect()`**: Rapid C5-E5-G5 tri-tone frequency sweep with linear attack and exponential decay.
- **`playWrong()`**: Sawtooth oscillator downward pitch ramp (180 Hz to 110 Hz) creating an intuitive low buzz.
- **`playClick()`**: Short 600 Hz to 200 Hz micro-sine pop (60ms).
- **`playCombo(combo)`**: Scalable musical pitch mapping base frequency `440 + min(combo, 10) * 60 Hz`.
- **`playVictory()`**: Multi-oscillator 5-note victory fanfare.
- **`speak(text)`**: Integrates `window.speechSynthesis` with speech rate `0.95` and pitch `1.05`.
