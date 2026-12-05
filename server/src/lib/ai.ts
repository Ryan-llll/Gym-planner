import OpenAI from "openai"
import dotenv from "dotenv"
import { trainingPlan, userProfile } from "../../types";

dotenv.config()

export async function generateWorkoutPlan(profileData: userProfile | Record <string, any>,
): Promise< Omit<trainingPlan, 'id' | 'userId' | 'version' | 'createdAt'>> {

    const normalizedProfileData: userProfile = {
        goal: profileData.goal || 'bulk',
        experience: profileData.experience || 'beginner',
        days: profileData.days || 3,
        sessions: profileData.sessions || 60,
        equipment: profileData.equipment || 'home',
        split: profileData.split || 'full_body',
    }

    const apiKey = process.env.OPEN_ROUTER_API_KEY
    if (!apiKey) {
        throw new Error("OpenAI API key is not set in environment variables.")
    }

    const openai = new OpenAI({
        apiKey, baseURL: "https://openrouter.ai/api/v1",
        defaultHeaders: {
            "HTTP-Referer": process.env.BASE_URL || "http://localhost:3002",
            "X-Title": "Gym Planner"
        }
    })


    const prompt = buildPrompt(normalizedProfileData)

    try {
        const completion = await openai.chat.completions.create({
            model: 'openrouter/free',
            messages: [
                {
                    role: "system",
                    content: "You are a fitness expert and personal trainer. Your task is to create personalized workout plans based on user profiles."
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
        })

        const content = completion.choices[0].message?.content
        if (!content) {
            throw new Error("No content returned from the API.")
        }
       const planData = JSON.parse(content);
        return formatPlanResponse(planData, normalizedProfileData);
    } catch (error) {
        console.error("Error generating workout plan:", error)
        throw new Error("Failed to generate workout plan.")
    }

}


function formatPlanResponse(aiResponse: any, profile: userProfile): Omit<trainingPlan, 'id' | 'userId' | 'version' | 'createdAt'>  {
    const plan: Omit<trainingPlan, "id" | "userId" | "version" | "createdAt"> = {
        overview: {
            goal: aiResponse.overview?.goal || `Custom plan for ${profile.goal}`,
            frequency: aiResponse.overview?.frequency || `${profile.days} days per week`,
            split: aiResponse.overview?.split || profile.split,
            notes: aiResponse.overview?.notes || "This plan is generated based on your profile."
        },
        weeklySchedule: (aiResponse.weeklySchedule || []).map((day: any) => ({
            day: day.day || "Day",
            focus: day.focus || "General",
            exercises: (day.exercises || []).map((exercise: any) => ({
                name: exercise.name || "Exercise",
                sets: exercise.sets || 3,
                reps: exercise.reps || "10-12",
                rest: exercise.rest || "60s",
                notes: exercise.notes || ""
            }))
        })),
        progression: aiResponse.progression || "Increase intensity or volume over time based on your progress.",
    }
    return plan
}


function buildPrompt(profile: userProfile): string {
    const goalMap: Record<string, string> = {
        bulk: "build muscle mass",
        cut: "lose fat and improve muscle definition",
        strength: "increase overall strength and power",
        endurance: "improve cardiovascular and muscular endurance"
    }

    const experienceMap: Record<string, string> = {
        beginner: "new to structured training, needs basic guidance",
        intermediate: "has some experience with training, looking for a more structured plan",
        advanced: "experienced in training, looking for a challenging and optimized plan"
    }

    const equipmentMap: Record<string, string> = {
        full_gym: "access to a full gym with a variety of equipment",
        home: "limited to home gym equipment (dumbbells, resistance bands, etc.)",
        bodyweight: "only bodyweight exercises are available"
    }

    const splitMap: Record<string, string> = {
        full_body: "full-body workouts each session",
        upper_lower: "alternating upper and lower body workouts",
        push_pull_legs: "a push/pull/legs split, focusing on different muscle groups each session",
        custom: "a custom split based on the user's preferences and goals"
    }

    return `
        Create a personalized ${profile.days}-day per week workout plan for a user whose goal is to ${goalMap[profile.goal]}, 
        has ${experienceMap[profile.experience]}, and has ${equipmentMap[profile.equipment]}.
        The user prefers a ${splitMap[profile.split]}.

        The plan should include:
        - A detailed overview of the plan, including the goal, frequency, split, and any additional notes.
        - A weekly schedule with each day labeled (e.g., Day 1, Day 2, etc.), specifying the focus of the workout (e.g., upper body, lower body, full body) and a list of exercises for that day.
        - For each exercise, provide the name, number of sets, reps (or duration), rest period between sets, and any relevant notes or tips.

        Format the output as a JSON object with the following structure:
        {
            "overview": {
                "goal": string,
                "frequency": string,
                "split": string,
                "notes": string
            },
            "weeklySchedule": [
                {
                    "day": string,
                    "focus": string,
                    "exercises": [
                        {
                            "name": string,
                            "sets": number,
                            "reps": string,
                            "rest": string,
                            "notes": string
                        }
                    ]
                }
            ],
            "progression": string,
            "version": number,
            "createdAt": string
        }

        Ensure the JSON is properly formatted and valid. Do not include any additional text or explanations outside of the JSON structure.
    `
}       