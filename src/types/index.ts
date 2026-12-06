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

export interface userProfile {
    goal: string
    experience: string
    days: number
    sessions: number
    equipment: string
    split: string
}


export interface planOverview {
    goal: string
    frequency: string
    split: string
    notes: string
}

export interface daySchedule {
    day: string
    focus: string
    exercises: exercise[]
}

export interface exercise {
    name: string
    sets: number
    reps: string
    rest: string
    notes: string
}




export interface trainingPlan {
    id: string
    userId: string
    overview: planOverview
    weeklySchedule: daySchedule[]
    progression: string
    version: number
    createdAt: string
}

export interface exercise {
  name: string;
  sets: number;
  reps: string;
  rest: string;
  rpe: number;
  notes: string;
}