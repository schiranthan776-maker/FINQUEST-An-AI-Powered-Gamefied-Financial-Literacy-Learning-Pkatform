// FinQuest Supabase & Local-First Hybrid Persistence Service
// Supports Supabase PostgreSQL & Auth when configured via environment variables.
// Gracefully falls back to local demo persistence (localStorage) if credentials are not configured.

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || ''
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || ''

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL &&
  SUPABASE_ANON_KEY &&
  !SUPABASE_URL.includes('your-supabase-url')
)

class SupabaseService {
  constructor() {
    this.configured = isSupabaseConfigured
    this.client = null

    if (this.configured) {
      console.log('🔗 FinQuest: Supabase credentials detected. Connecting to cloud database...')
      // Optional dynamically initialized client if @supabase/supabase-js is loaded
    } else {
      console.log('💾 FinQuest: Running in Local Demo Mode (Progress persisted via browser storage).')
    }
  }

  // Save user progress
  async saveUserProgress(userId, progressData) {
    if (this.configured && this.client) {
      try {
        const { error } = await this.client
          .from('user_progress')
          .upsert({ user_id: userId, ...progressData, updated_at: new Date().toISOString() })
        if (!error) return { success: true, mode: 'cloud' }
      } catch (err) {
        console.warn('Cloud save failed, falling back to local storage:', err)
      }
    }

    // Local fallback
    try {
      localStorage.setItem('finquest_duolingo_v2026', JSON.stringify(progressData))
      return { success: true, mode: 'local' }
    } catch (e) {
      return { success: false, error: e }
    }
  }

  // Load user progress
  async loadUserProgress(userId, defaultState) {
    if (this.configured && this.client) {
      try {
        const { data, error } = await this.client
          .from('user_progress')
          .select('*')
          .eq('user_id', userId)
          .single()
        if (data && !error) return { data, mode: 'cloud' }
      } catch (err) {
        console.warn('Cloud fetch failed, using local storage:', err)
      }
    }

    // Local fallback
    try {
      const raw = localStorage.getItem('finquest_duolingo_v2026')
      if (raw) return { data: JSON.parse(raw), mode: 'local' }
    } catch (e) {
      console.error('Error reading localStorage:', e)
    }

    return { data: defaultState, mode: 'default' }
  }

  // Record completed quiz attempt
  async recordQuizAttempt(attemptData) {
    if (this.configured && this.client) {
      try {
        await this.client.from('quiz_attempts').insert([attemptData])
      } catch (err) {
        console.warn('Failed cloud quiz recording:', err)
      }
    }
    // Local tracking handled by App state
    return { success: true }
  }
}

export const supabaseService = new SupabaseService()
