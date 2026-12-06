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