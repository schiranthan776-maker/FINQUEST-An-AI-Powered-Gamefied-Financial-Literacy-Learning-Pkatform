// FinQuest Master Gamification Registry: Quests, Badges, Shop Items, and Leagues

export const DAILY_QUESTS = [
  { id: 'dq-1', title: 'Daily Scholar', desc: 'Complete 1 financial lesson today', target: 1, xpReward: 40, gemReward: 15, icon: '📚' },
  { id: 'dq-2', title: 'Precision Master', desc: 'Achieve 100% accuracy in a quiz', target: 1, xpReward: 50, gemReward: 20, icon: '🎯' },
  { id: 'dq-3', title: 'Knowledge Explorer', desc: 'Review at least 4 flashcards', target: 1, xpReward: 30, gemReward: 10, icon: '💡' },
  { id: 'dq-4', title: 'Streak Keeper', desc: 'Practice for 3 consecutive days', target: 3, xpReward: 60, gemReward: 25, icon: '🔥' }
]

export const ACHIEVEMENTS = [
  { id: 'ach-1', title: 'First Lesson', desc: 'Complete your first financial lesson', icon: '🐣', category: 'Milestone', rewardXp: 50 },
  { id: 'ach-2', title: 'First Perfect Lesson', desc: 'Complete a lesson with 100% accuracy without losing hearts', icon: '⭐', category: 'Mastery', rewardXp: 100 },
  { id: 'ach-3', title: 'Three-Day Streak', desc: 'Practice consistently for 3 days in a row', icon: '🔥', category: 'Streak', rewardXp: 120 },
  { id: 'ach-4', title: 'Seven-Day Streak', desc: 'Reach a full week of daily financial learning', icon: '⚡', category: 'Streak', rewardXp: 250 },
  { id: 'ach-5', title: 'Budget Beginner', desc: 'Master the Money Basics & Budgeting world', icon: '📊', category: 'World', rewardXp: 200 },
  { id: 'ach-6', title: 'Banking Explorer', desc: 'Master DICGC safety, UPI rules, and banking products', icon: '🏦', category: 'World', rewardXp: 200 },
  { id: 'ach-7', title: 'Investing Starter', desc: 'Explore mutual funds, SIPs, and stock compounding', icon: '📈', category: 'World', rewardXp: 250 },
  { id: 'ach-8', title: 'Credit Smart', desc: 'Understand CIBIL scores and avoid credit card traps', icon: '💳', category: 'World', rewardXp: 200 },
  { id: 'ach-9', title: 'Tax Ready', desc: 'Master Old vs New Tax Regimes, 87A rebate, and TDS', icon: '🧾', category: 'World', rewardXp: 300 },
  { id: 'ach-10', title: 'Scam Spotter', desc: 'Identify phishing, digital arrest, and UPI collect traps', icon: '🛡️', category: 'Security', rewardXp: 200 },
  { id: 'ach-11', title: 'Flashcard Master', desc: 'Review concept flashcards across all worlds', icon: '🧠', category: 'Study', rewardXp: 150 },
  { id: 'ach-12', title: 'Money Master', desc: 'Unlock all 5 core worlds and reach Level 5', icon: '👑', category: 'Legend', rewardXp: 500 }
]

export const SHOP_ITEMS = [
  { id: 'shop-1', title: 'Streak Freeze', desc: 'Protects your streak if you miss a day of practice.', price: 150, icon: '🧊', type: 'freeze' },
  { id: 'shop-2', title: 'Heart Refill', desc: 'Instantly restores all 5 hearts to full capacity.', price: 100, icon: '❤️', type: 'hearts' },
  { id: 'shop-3', title: 'Double XP Boost (15m)', desc: 'Earn 2x XP on all completed lessons for 15 minutes.', price: 200, icon: '⚡', type: 'boost' },
  { id: 'shop-4', title: 'Finny Scholar Outfit', desc: 'Equip Finny the Mascot with a Graduation Cap & Academic Glasses.', price: 350, icon: '🎓', type: 'outfit' },
  { id: 'shop-5', title: 'Finny Banker Suit', desc: 'Dress Finny in a crisp Financial Wall Street Suit & Tie!', price: 450, icon: '💼', type: 'outfit' }
]

export const LEADERBOARD_BOTS = [
  { id: 'bot-1', name: 'Aarav Sharma', xp: 1420, streak: 14, league: 'Diamond', avatar: '👨‍💼', badge: '🥇 1st', isDemo: true },
  { id: 'bot-2', name: 'Priya Patel', xp: 1280, streak: 11, league: 'Diamond', avatar: '👩‍🔬', badge: '🥈 2nd', isDemo: true },
  { id: 'bot-3', name: 'Rohan Gupta', xp: 1150, streak: 9, league: 'Diamond', avatar: '👨‍💻', badge: '🥉 3rd', isDemo: true },
  { id: 'bot-4', name: 'Ananya Verma', xp: 980, streak: 8, league: 'Diamond', avatar: '👩‍🎨', badge: '#4', isDemo: true },
  { id: 'bot-5', name: 'Vikram Singh', xp: 890, streak: 7, league: 'Diamond', avatar: '👨‍🚀', badge: '#5', isDemo: true },
  { id: 'bot-6', name: 'Neha Joshi', xp: 740, streak: 5, league: 'Diamond', avatar: '👩‍⚖️', badge: '#6', isDemo: true }
]
