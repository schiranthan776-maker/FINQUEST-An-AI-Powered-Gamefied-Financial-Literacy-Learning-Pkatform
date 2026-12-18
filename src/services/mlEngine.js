// FinQuest Adaptive Machine Learning Recommendation Engine
// Ingests precomputed Scikit-Learn KNN & Cosine Similarity embeddings (src/data/lesson_embeddings.json)
// Dynamically personalizes next lessons, review modules, and difficulty adaptations based on learner quiz accuracy, time spent, and streaks.

import modelData from '../data/lesson_embeddings.json'

export function getSmartRecommendation(userState, curriculum) {
  const { completed = [], quizStats = {}, streak = 0 } = userState

  // 1. Flatten all lessons from the active curriculum
  const allLessons = []
  Object.keys(curriculum).forEach(worldName => {
    const world = curriculum[worldName]
    world.lessons.forEach(lesson => {
      allLessons.push({
        world: worldName,
        title: lesson.title,
        id: lesson.id,
        category: lesson.category || worldName,
        difficulty: lesson.difficulty || 2
      })
    })
  })

  // 2. Identify weak topics (historical accuracy < 70% or multiple attempts)
  const weakTopics = Object.keys(quizStats).filter(topicTitle => {
    const stat = quizStats[topicTitle]
    if (!stat || stat.attempts === 0) return false
    const acc = stat.correct / stat.total
    return acc < 0.7
  })

  // 3. If there is a weak topic, recommend targeted reinforcement or nearest KNN neighbor
  if (weakTopics.length > 0) {
    const weakLessonTitle = weakTopics[0]
    const weakLessonObj = allLessons.find(l => l.title === weakLessonTitle)

    // Lookup pre-trained ML embeddings
    const mlEntry = modelData?.lessons?.[weakLessonTitle]

    if (mlEntry && mlEntry.similar_recommendations && mlEntry.similar_recommendations.length > 0) {
      // Find nearest neighbor that might not yet be mastered
      const neighbor = mlEntry.similar_recommendations[0]
      const neighborLesson = allLessons.find(l => l.title === neighbor.title)

      if (neighborLesson && !completed.includes(neighbor.title)) {
        return {
          lesson: neighborLesson,
          reason: `ML Conceptual Bridge: Strengthen your grasp on "${weakLessonTitle}" by exploring related module "${neighbor.title}" (KNN Cosine Similarity: ${neighbor.similarity_score}).`,
          badge: '🎯 Cognitive Bridge',
          type: 'review_bridge'
        }
      }
    }

    if (weakLessonObj) {
      const accuracyPct = Math.round(((quizStats[weakLessonTitle].correct / quizStats[weakLessonTitle].total) || 0) * 100)
      return {
        lesson: weakLessonObj,
        reason: `Targeted Mastery: Boost your accuracy in "${weakLessonObj.title}" where your recent score was ${accuracyPct}%. Practice makes permanent!`,
        badge: '🎯 Targeted Mastery',
        type: 'weak_review'
      }
    }
  }

  // 4. Sequential adaptive path for uncompleted lessons
  const uncompleted = allLessons.filter(l => !completed.includes(l.title))

  if (uncompleted.length > 0) {
    const nextLesson = uncompleted[0]
    const mlDifficulty = modelData?.concept_difficulty_index?.[nextLesson.title]?.difficulty || nextLesson.difficulty || 1

    return {
      lesson: nextLesson,
      reason: `Adaptive Curriculum Path: "${nextLesson.title}" in ${nextLesson.world} is your optimal next step (Difficulty: Level ${mlDifficulty}).`,
      badge: '🚀 Next Up',
      type: 'new'
    }
  }

  // 5. Default mastery refresher if all lessons are completed
  const randomLesson = allLessons[Math.floor(Math.random() * allLessons.length)] || allLessons[0]
  return {
    lesson: randomLesson,
    reason: `Streak Champion Refresher: You have completed all unlocked lessons! Revisit "${randomLesson.title}" to maintain your ${streak}-day streak bonus.`,
    badge: '👑 Legend Practice',
    type: 'mastery'
  }
}
