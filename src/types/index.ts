export interface User {
    id: string
    email: string
    createdAt: string
}

export interface UserProfile {
    userId: string
    goal: 'cut' | 'bulk' | 'strength' | 'endurance'
    experience: 'beginner' | 'intermediate' | 'advanced'
    days: number
    sessions: number
    equipment: 'full_gym' | 'home' | 'bodyweight'
    split: 'full_body' | 'upper_lower' | 'push_pull_legs' | 'custom'
}