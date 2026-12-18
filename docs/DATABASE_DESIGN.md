# FinQuest: Database Design & Data Architecture

---

### 1. Entity-Relationship (ER) Diagram

```mermaid
erDiagram
    USERS ||--|| PROFILES : has
    USERS ||--|| USER_PROGRESS : tracks
    USERS ||--o{ QUIZ_ATTEMPTS : logs
    USERS ||--o{ USER_ACHIEVEMENTS : unlocks
    CURRICULUM ||--o{ LESSONS : contains
    LESSONS ||--o{ FLASHCARDS : includes
    LESSONS ||--o{ VIDEO_SCENES : presents
    LESSONS ||--o{ QUESTIONS : assesses

    PROFILES {
        uuid id PK
        string full_name
        string username
        string avatar_url
        string outfit
        timestamp updated_at
    }

    USER_PROGRESS {
        uuid id PK
        uuid user_id FK
        integer xp
        integer gems
        integer hearts
        integer streak
        text_array completed_lessons
        string current_world
        date last_active_date
        timestamp updated_at
    }

    QUIZ_ATTEMPTS {
        uuid id PK
        uuid user_id FK
        string lesson_title
        string world_name
        integer score
        integer total_questions
        numeric accuracy_pct
        integer time_spent_secs
        integer xp_awarded
        integer gems_awarded
        timestamp attempted_at
    }

    USER_ACHIEVEMENTS {
        uuid id PK
        uuid user_id FK
        string achievement_id
        timestamp unlocked_at
    }
```

---

### 2. Table Specifications & Data Dictionaries

#### 2.1 `profiles` Table
Stores user public profile information and cosmetic customizer states.
- `id` (UUID, Primary Key): References Supabase `auth.users.id`.
- `full_name` (Text): Display name of learner (defaults to "Financial Learner").
- `username` (Text, Unique): Unique handle for leaderboard tracking.
- `avatar_url` (Text): Character avatar emoji or asset URL.
- `outfit` (Text): Active mascot outfit (`default`, `scholar`, `banker`).
- `created_at` / `updated_at` (Timestamptz): Audit timestamps.

#### 2.2 `user_progress` Table
Stores real-time gamification and learning progression.
- `id` (UUID, Primary Key): Unique row identifier.
- `user_id` (UUID, Unique): Foreign key to user account.
- `xp` (Integer): Total experience points earned across all modules.
- `gems` (Integer): Virtual in-app treasury currency.
- `hearts` (Integer, 0 to 5): Remaining health points before review required.
- `streak` (Integer): Count of consecutive daily active learning days.
- `completed_lessons` (Text Array): Titles of finished modules (e.g. `['What is Money?', 'Needs vs Wants']`).
- `current_world` (Text): Active learning world (e.g. 'Money Basics').
- `last_active_date` (Date): Timestamp used to increment streak once per calendar day.

#### 2.3 `quiz_attempts` Table
Granular learning analytics logging every completed quiz attempt for the ML recommendation engine.
- `id` (UUID, Primary Key): Unique attempt ID.
- `user_id` (UUID): Identifier of learner.
- `lesson_title` (Text): Module title.
- `score` (Integer): Number of correct responses.
- `total_questions` (Integer): Number of questions in module.
- `accuracy_pct` (Numeric): Percentage accuracy (`score / total * 100`).
- `time_spent_secs` (Integer): Time spent in seconds.
- `attempted_at` (Timestamptz): Timestamp of attempt.

---

### 3. Hybrid Local-First Architecture
FinQuest is engineered to be **Local-First**:
1. When unauthenticated or when credentials are not configured, FinQuest writes atomically to `localStorage` under key `finquest_duolingo_v2026`.
2. All features (Calculators, Tutor, Flashcards, Path, Audio, Shop, Quests) function 100% offline without crashing or throwing HTTP 401 exceptions.
3. When `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are provided in `.env`, `supabaseService` automatically syncs state with the cloud PostgreSQL database and respects Row Level Security (RLS).
