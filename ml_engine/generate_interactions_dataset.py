"""
FinQuest ML Recommendation Engine - Dataset Generator
Generates realistic interaction records across financial learning modules.
Features captured: learner_id, lesson_id, world, difficulty, attempts, accuracy, time_spent, error_types.
"""

import pandas as pd
import numpy as np
import os

np.random.seed(42)

WORLDS_AND_LESSONS = [
    # World 1: Money Basics
    {"id": "w1-l1", "title": "What is Money?", "world": "Money Basics", "difficulty": 1, "category": "Foundations"},
    {"id": "w1-l2", "title": "Needs vs Wants", "world": "Money Basics", "difficulty": 1, "category": "Cash Flow"},
    {"id": "w1-l3", "title": "Budgeting Basics", "world": "Money Basics", "difficulty": 2, "category": "Budgeting"},
    {"id": "w1-l4", "title": "Inflation & Purchasing Power", "world": "Money Basics", "difficulty": 2, "category": "Macroeconomics"},
    {"id": "w1-l5", "title": "Emergency Funds", "world": "Money Basics", "difficulty": 2, "category": "Savings"},
    {"id": "w1-l6", "title": "Opportunity Cost", "world": "Money Basics", "difficulty": 2, "category": "Decision Making"},

    # World 2: Saving & Banking
    {"id": "w2-l1", "title": "Savings Account & DICGC", "world": "Saving & Banking", "difficulty": 1, "category": "Banking"},
    {"id": "w2-l2", "title": "Compound Interest Magic", "world": "Saving & Banking", "difficulty": 3, "category": "Interest Mathematics"},
    {"id": "w2-l3", "title": "UPI & Digital Payment Security", "world": "Saving & Banking", "difficulty": 2, "category": "Digital Payments"},
    {"id": "w2-l4", "title": "Fixed & Recurring Deposits", "world": "Saving & Banking", "difficulty": 2, "category": "Deposits"},
    {"id": "w2-l5", "title": "Digital Banking Fraud Defense", "world": "Saving & Banking", "difficulty": 2, "category": "Cyber Safety"},

    # World 3: Investing
    {"id": "w3-l1", "title": "Risk & Return Dynamics", "world": "Investing", "difficulty": 2, "category": "Investing Principles"},
    {"id": "w3-l2", "title": "Stocks & Equity Ownership", "world": "Investing", "difficulty": 3, "category": "Equities"},
    {"id": "w3-l3", "title": "Mutual Funds & SIP Investing", "world": "Investing", "difficulty": 2, "category": "Mutual Funds"},
    {"id": "w3-l4", "title": "Diversification & Asset Allocation", "world": "Investing", "difficulty": 3, "category": "Portfolio Strategy"},
    {"id": "w3-l5", "title": "Ponzi Schemes & Fraud Avoidance", "world": "Investing", "difficulty": 2, "category": "Scam Prevention"},

    # World 4: Credit & Debt
    {"id": "w4-l1", "title": "Credit Score & CIBIL Basics", "world": "Credit & Debt", "difficulty": 2, "category": "Credit Bureau"},
    {"id": "w4-l2", "title": "Loans & EMI Mathematics", "world": "Credit & Debt", "difficulty": 3, "category": "Debt Mechanics"},
    {"id": "w4-l3", "title": "Credit Cards & Interest Traps", "world": "Credit & Debt", "difficulty": 2, "category": "Credit Cards"},
    {"id": "w4-l4", "title": "Good Debt vs Bad Debt", "world": "Credit & Debt", "difficulty": 2, "category": "Debt Strategy"},

    # World 5: Taxes & Laws
    {"id": "w5-l1", "title": "Income Tax Regimes in India", "world": "Taxes & Laws", "difficulty": 3, "category": "Direct Taxation"},
    {"id": "w5-l2", "title": "TDS & Capital Gains Basics", "world": "Taxes & Laws", "difficulty": 3, "category": "Tax Mechanics"},
    {"id": "w5-l3", "title": "GST & Indirect Taxes", "world": "Taxes & Laws", "difficulty": 2, "category": "Indirect Tax"},

    # World 6: Insurance & Safety
    {"id": "w6-l1", "title": "Life & Health Insurance Essentials", "world": "Insurance & Safety", "difficulty": 2, "category": "Insurance"},

    # World 7: Retirement & Long-Term
    {"id": "w7-l1", "title": "PPF & National Pension System (NPS)", "world": "Retirement & Long-Term", "difficulty": 3, "category": "Retirement Vehicles"},

    # World 8: Safety & Scam Defense
    {"id": "w8-l1", "title": "Digital Arrest & Phishing Shield", "world": "Safety & Scam Defense", "difficulty": 1, "category": "Cyber Safety"}
]

def generate_datasets(num_users=250, output_dir="ml_engine"):
    os.makedirs(output_dir, exist_ok=True)
    
    # 1. Lesson Features Dataset
    lessons_df = pd.DataFrame(WORLDS_AND_LESSONS)
    lessons_path = os.path.join(output_dir, "lesson_features.csv")
    lessons_df.to_csv(lessons_path, index=False)
    print(f"Generated {len(lessons_df)} lesson features at: {lessons_path}")

    # 2. Synthetic Learner Interactions Dataset
    interactions = []
    for user_id in range(1, num_users + 1):
        # User profile skill factor (0.4 = novice, 0.9 = advanced)
        user_skill = np.random.uniform(0.45, 0.95)
        streak = np.random.randint(1, 28)
        
        # Pick 5 to 15 random lessons completed by this learner
        num_lessons = np.random.randint(4, len(WORLDS_AND_LESSONS) + 1)
        selected_lessons = np.random.choice(WORLDS_AND_LESSONS, size=num_lessons, replace=False)

        for l in selected_lessons:
            diff = l["difficulty"]
            # Probability of correct answer depends on user skill vs difficulty
            base_acc = np.clip(user_skill - (diff * 0.1) + np.random.normal(0, 0.08), 0.25, 1.0)
            score = int(round(base_acc * 5)) # score out of 5
            accuracy = score / 5.0
            time_spent = int(np.random.normal(120 + diff * 45, 30)) # seconds
            attempts = 1 if accuracy >= 0.8 else np.random.randint(1, 4)
            needs_review = 1 if accuracy < 0.70 else 0

            interactions.append({
                "user_id": f"usr_{user_id:04d}",
                "lesson_id": l["id"],
                "lesson_title": l["title"],
                "world": l["world"],
                "category": l["category"],
                "difficulty": diff,
                "score_out_of_5": score,
                "accuracy": round(accuracy, 2),
                "time_spent_secs": max(45, time_spent),
                "attempts": attempts,
                "streak_days": streak,
                "needs_review": needs_review
            })

    interactions_df = pd.DataFrame(interactions)
    interactions_path = os.path.join(output_dir, "user_learning_interactions.csv")
    interactions_df.to_csv(interactions_path, index=False)
    print(f"Generated {len(interactions_df)} user interactions at: {interactions_path}")

if __name__ == "__main__":
    generate_datasets()
