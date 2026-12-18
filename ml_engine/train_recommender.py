"""
FinQuest ML Recommendation Engine - Training & Model Evaluation Pipeline
Framework: Python, Pandas, NumPy, Scikit-Learn
Algorithms:
  1. Content-Based TF-IDF + Cosine Similarity Matrix
  2. K-Nearest Neighbors (KNN) Unsupervised Neighborhood Modeling
"""

import os
import json
import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.neighbors import NearestNeighbors
from sklearn.metrics.pairwise import cosine_similarity
from sklearn.preprocessing import MinMaxScaler

def train_and_export_recommender(data_dir="ml_engine"):
    interactions_path = os.path.join(data_dir, "user_learning_interactions.csv")
    lessons_path = os.path.join(data_dir, "lesson_features.csv")

    if not os.path.exists(interactions_path) or not os.path.exists(lessons_path):
        from generate_interactions_dataset import generate_datasets
        generate_datasets(output_dir=data_dir)

    print("=" * 60)
    print("FINQUEST ML ENGINE - TRAINING ADAPTIVE RECOMMENDER")
    print("=" * 60)

    # 1. Load Data
    interactions = pd.read_csv(interactions_path)
    lessons = pd.read_csv(lessons_path)

    print(f"Loaded {len(interactions)} learner interactions across {len(lessons)} unique lessons.")

    # 2. Compute Lesson Statistical Difficulty and Review Rate
    lesson_stats = interactions.groupby("lesson_id").agg(
        avg_accuracy=("accuracy", "mean"),
        avg_time_spent=("time_spent_secs", "mean"),
        total_attempts=("attempts", "sum"),
        review_rate=("needs_review", "mean")
    ).reset_index()

    # Ensure column is lesson_id
    if "id" in lessons.columns and "lesson_id" not in lessons.columns:
        lessons = lessons.rename(columns={"id": "lesson_id"})

    lessons_enriched = pd.merge(lessons, lesson_stats, on="lesson_id", how="left")
    lessons_enriched["avg_accuracy"] = lessons_enriched["avg_accuracy"].fillna(0.75)
    lessons_enriched["review_rate"] = lessons_enriched["review_rate"].fillna(0.20)

    # 3. Text Representation for Semantic Matching (World + Category + Title)
    lessons_enriched["text_corpus"] = (
        lessons_enriched["world"] + " " +
        lessons_enriched["category"] + " " +
        lessons_enriched["title"]
    )

    tfidf = TfidfVectorizer(stop_words="english")
    tfidf_matrix = tfidf.fit_transform(lessons_enriched["text_corpus"])
    
    # 4. Dense Feature Matrix (TF-IDF features + Scaled Difficulty + Scaled Review Rate)
    scaler = MinMaxScaler()
    numerical_features = scaler.fit_transform(
        lessons_enriched[["difficulty", "avg_accuracy", "review_rate"]]
    )

    # Combine TF-IDF dense array with numerical features
    combined_features = np.hstack([tfidf_matrix.toarray(), numerical_features])

    # 5. K-Nearest Neighbors (KNN) Model Fit
    knn_model = NearestNeighbors(n_neighbors=min(5, len(lessons_enriched)), metric="cosine")
    knn_model.fit(combined_features)

    # 6. Full Cosine Similarity Matrix
    cosine_sim_matrix = cosine_similarity(combined_features)

    print(f"\nModel Fit Completed successfully:")
    print(f" - Feature Space Dimensions: {combined_features.shape}")
    print(f" - Distance Metric: Cosine Distance")
    print(f" - KNN Neighbors: {knn_model.n_neighbors}")

    # 7. Construct Recommendation Dictionary
    recommender_export = {
        "metadata": {
            "version": "FinQuest-ML-2026.1",
            "model_type": "Hybrid Content-Based & KNN Neighborhood",
            "num_lessons": len(lessons_enriched),
            "generated_timestamp": "2026-10-12"
        },
        "lessons": {},
        "concept_difficulty_index": {}
    }

    for idx, row in lessons_enriched.iterrows():
        lesson_id = row["lesson_id"]
        # Find nearest 3 neighbors (excluding self)
        distances, indices = knn_model.kneighbors([combined_features[idx]])
        neighbor_indices = indices[0][1:] # drop self at index 0
        neighbor_distances = distances[0][1:]

        similar_lessons = []
        for n_idx, dist in zip(neighbor_indices, neighbor_distances):
            sim_score = float(round(1.0 - dist, 4))
            n_row = lessons_enriched.iloc[n_idx]
            similar_lessons.append({
                "lesson_id": n_row["lesson_id"],
                "title": n_row["title"],
                "world": n_row["world"],
                "similarity_score": sim_score
            })

        recommender_export["lessons"][row["title"]] = {
            "id": lesson_id,
            "world": row["world"],
            "category": row["category"],
            "difficulty": int(row["difficulty"]),
            "historical_avg_accuracy": float(round(row["avg_accuracy"], 2)),
            "historical_review_rate": float(round(row["review_rate"], 2)),
            "similar_recommendations": similar_lessons
        }

        recommender_export["concept_difficulty_index"][row["title"]] = {
            "difficulty": int(row["difficulty"]),
            "avg_accuracy": float(round(row["avg_accuracy"], 2))
        }

    # 8. Save Model Weights & Artifacts
    output_model_path = os.path.join(data_dir, "lesson_embeddings.json")
    with open(output_model_path, "w") as f:
        json.dump(recommender_export, f, indent=2)

    # Also export directly to src/data/lesson_embeddings.json for frontend Vite bundling
    frontend_export_dir = os.path.join("src", "data")
    os.makedirs(frontend_export_dir, exist_ok=True)
    frontend_model_path = os.path.join(frontend_export_dir, "lesson_embeddings.json")
    with open(frontend_model_path, "w") as f:
        json.dump(recommender_export, f, indent=2)

    print(f"\nArtifacts Saved Successfully:")
    print(f" -> Python Artifact: {output_model_path}")
    print(f" -> Frontend Bundle: {frontend_model_path}")

    # 9. Demonstration Test Inference
    print("\n" + "=" * 60)
    print("DEMO INFERENCE TEST")
    print("=" * 60)
    test_lesson = "Compound Interest Magic"
    test_sim = recommender_export["lessons"].get(test_lesson, {})
    print(f"Query Lesson: '{test_lesson}'")
    print(f"Target Neighbors suggested by KNN:")
    for sim in test_sim.get("similar_recommendations", []):
        print(f" -> {sim['title']} ({sim['world']}) | Cosine Similarity: {sim['similarity_score']}")

    return recommender_export

if __name__ == "__main__":
    train_and_export_recommender()
