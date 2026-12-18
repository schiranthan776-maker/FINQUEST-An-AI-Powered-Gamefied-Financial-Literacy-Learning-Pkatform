# FinQuest: Machine Learning Methodology & Recommendation Engine

---

### 1. Problem Formulation
In personalized education, static curricula fail learners who either struggle with conceptual prerequisites or master topics rapidly. The goal of the FinQuest ML Recommendation Subsystem is to adaptively sequence learning modules based on:
1. Historical quiz accuracy and error patterns
2. Module conceptual difficulty (Levels 1 to 3)
3. Latency / time spent on quiz attempts
4. Current learning streak and completion history

The recommendation objective function balances two goals:
$$\text{Reward} = \alpha \cdot \text{MasteryGapScore} + (1 - \alpha) \cdot \text{CurriculumProgressionScore}$$

Where $\alpha \in [0, 1]$ shifts dynamically: if a learner scores below 70% in any conceptual cluster, $\alpha \to 1$ (prioritizing targeted review and nearest cognitive bridges).

---

### 2. Feature Engineering & Dataset Generation

The dataset generator (`ml_engine/generate_interactions_dataset.py`) produces 3,351 synthetic learner interactions across 250 learners and 23 financial concepts.

#### Feature Vector Components:
1. **Text Corpus Vectorization**: $\text{TF-IDF}(\text{World} \oplus \text{Category} \oplus \text{Title})$
2. **Normalized Numerical Features**:
   - $\text{Difficulty} \in [1, 3]$ (MinMax Scaled)
   - $\text{Historical Average Accuracy} \in [0.0, 1.0]$
   - $\text{Historical Review Rate} \in [0.0, 1.0]$

The combined feature matrix has dimensions:
$$\mathbf{X} \in \mathbb{R}^{23 \times 88}$$

---

### 3. Algorithm Selection: Content-Based TF-IDF + K-Nearest Neighbors (KNN)

#### 3.1 Cosine Similarity Formulation
Cosine similarity measures the angular orientation between two normalized lesson feature vectors $\mathbf{u}$ and $\mathbf{v}$:

$$\text{CosineSimilarity}(\mathbf{u}, \mathbf{v}) = \frac{\mathbf{u} \cdot \mathbf{v}}{\|\mathbf{u}\|_2 \|\mathbf{v}\|_2} = \frac{\sum_{i=1}^{n} u_i v_i}{\sqrt{\sum_{i=1}^{n} u_i^2} \sqrt{\sum_{i=1}^{n} v_i^2}}$$

#### 3.2 Unsupervised K-Nearest Neighbors (KNN)
We fit a `NearestNeighbors` model (`metric='cosine'`, $k=5$) using `sklearn.neighbors.NearestNeighbors`:
- For any lesson where a user demonstrates low accuracy, KNN finds the closest conceptual neighbors in latent feature space.
- Example: For "Compound Interest Magic", KNN outputs:
  - 1. *Loans & EMI Mathematics* ($\text{Similarity} = 0.7150$)
  - 2. *Income Tax Regimes in India* ($\text{Similarity} = 0.6663$)
  - 3. *Diversification & Asset Allocation* ($\text{Similarity} = 0.6643$)

---

### 4. Client-Side Hybrid Inference (`src/services/mlEngine.js`)
To eliminate network latency during learning sessions, the Python training pipeline exports precomputed embeddings to `src/data/lesson_embeddings.json`.

The JavaScript client evaluates:
```javascript
// Pseudocode of real-time client inference
if (userHasWeakConcept(accuracy < 0.70)) {
  const neighbors = model.lessons[weakTopic].similar_recommendations;
  return {
    lesson: neighbors[0],
    reason: `ML Conceptual Bridge: Strengthen your grasp on "${weakTopic}" by exploring related module "${neighbors[0].title}" (Cosine Similarity: ${neighbors[0].similarity_score}).`,
    badge: '🎯 Cognitive Bridge'
  };
} else {
  return getNextSequentialLesson(uncompletedLessons);
}
```

---

### 5. Explainable AI (XAI)
Every recommendation surfaced in FinQuest is accompanied by a transparent reason badge:
- **Targeted Review**: "Targeted Mastery: Boost your accuracy in 'Compound Interest Magic' where your recent score was 60%."
- **Cognitive Bridge**: "ML Conceptual Bridge: Strengthen your grasp on 'Compound Interest Magic' by exploring related module 'Loans & EMI Mathematics' (KNN Cosine Similarity: 0.715)."
- **Sequential Progression**: "Adaptive Curriculum Path: 'Needs vs Wants' in Money Basics is your optimal next step (Difficulty: Level 1)."

---

### 6. Repeatable Execution & Verification Commands
To retrain the model and inspect inference on the command line:
```powershell
# 1. Run model training and export artifacts
python ml_engine/train_recommender.py

# 2. Test recommendation CLI for a weak concept
python ml_engine/recommend_cli.py --weak "Compound Interest"

# 3. Test recommendation CLI for completed sequence
python ml_engine/recommend_cli.py --completed "What is Money?,Needs vs Wants"
```
