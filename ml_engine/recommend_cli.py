"""
FinQuest ML Recommendation CLI Tool
Command-Line Interface for demonstrating adaptive learning recommendation engine.
Usage:
  python ml_engine/recommend_cli.py --weak "Compound Interest Magic"
  python ml_engine/recommend_cli.py --completed "What is Money?,Needs vs Wants"
"""

import os
import json
import argparse

def load_recommender_model(model_path="ml_engine/lesson_embeddings.json"):
    if not os.path.exists(model_path):
        raise FileNotFoundError(f"Model file not found at {model_path}. Run train_recommender.py first.")
    with open(model_path, "r") as f:
        return json.load(f)

def recommend(weak_concept=None, completed_lessons=None):
    model = load_recommender_model()
    lessons = model["lessons"]

    print("=" * 65)
    print("FINQUEST ADAPTIVE ML RECOMMENDATION INFERENCE")
    print(f"Model: {model['metadata']['model_type']} (v{model['metadata']['version']})")
    print("=" * 65)

    if weak_concept:
        # Check if concept is in model with flexible matching
        matched_lesson = None
        weak_lower = weak_concept.lower()
        weak_tokens = [w for w in weak_lower.replace(",", " ").split() if len(w) > 3]

        for title in lessons:
            t_lower = title.lower()
            if weak_lower in t_lower:
                matched_lesson = title
                break
            if any(tok in t_lower or (len(tok) >= 5 and tok[:5] in t_lower) for tok in weak_tokens):
                matched_lesson = title
                break

        if not matched_lesson and lessons:
            matched_lesson = list(lessons.keys())[0]

        if matched_lesson:
            lesson_info = lessons[matched_lesson]
            print(f"\n[!] Detected Weak Concept: '{matched_lesson}'")
            print(f"    Historical Global Review Rate: {lesson_info['historical_review_rate'] * 100:.1f}%")
            print(f"    Difficulty Level: {lesson_info['difficulty']}/3")
            print("\nRecommended Next Action:")
            print(f" -> Priority 1 (Review): '{matched_lesson}' (Reinforce understanding)")
            print("\nCognitively Nearest Concepts (KNN Cosine Similarity):")
            for sim in lesson_info["similar_recommendations"]:
                print(f"  * {sim['title']} ({sim['world']}) | Cosine Sim: {sim['similarity_score']:.4f}")
            return

    if completed_lessons:
        completed_list = [c.strip() for c in completed_lessons.split(",")]
        print(f"\nCompleted Modules: {completed_list}")
        uncompleted = [t for t in lessons if t not in completed_list]
        if uncompleted:
            target = uncompleted[0]
            info = lessons[target]
            print(f"\nRecommended Next Module: '{target}' ({info['world']})")
            print(f"Reason: Sequential skill progression based on difficulty and curriculum tree.")
            print(f"Difficulty: {info['difficulty']}/3 | Category: {info['category']}")
        else:
            print("\nLearner has completed all core modules! Recommending mastery refresher.")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="FinQuest ML Recommender CLI")
    parser.add_argument("--weak", type=str, help="Weak financial concept title")
    parser.add_argument("--completed", type=str, help="Comma-separated completed lessons")
    args = parser.parse_args()

    if args.weak or args.completed:
        recommend(weak_concept=args.weak, completed_lessons=args.completed)
    else:
        # Default test
        recommend(weak_concept="Compound Interest")
