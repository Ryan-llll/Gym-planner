import {Router, type Request, type Response} from "express"
import { prisma } from "../lib/prisma"
import { generateWorkoutPlan } from "../lib/ai"

export const planRouter = Router()


planRouter.post('/generate', async (req: Request, res: Response) => {
    try {
        const { userId } = req.body

        if (!userId) {
            return res.status(400).json({ message: 'User ID is required' })
        } 

        const profile = await prisma.user_profile.findUnique({
            where: { userId: userId }
        })

        if (!profile) {
            return res.status(404).json({ message: 'Profile not found' })
        }

        const latestPlan = await prisma.training_plan.findFirst({
            where: { userId: userId },
            orderBy: { createdAt: 'desc' },
            select: { version: true },
        })

        const newVersion = latestPlan ? latestPlan.version + 1 : 1
        let planJson = {}

        try {
            planJson = await generateWorkoutPlan(profile)
        } catch (error) {
            console.error('Error generating plan:', error)
            return res.status(500).json({ message: 'Failed to generate plan' })
        }


        const planText = JSON.stringify(planJson, null, 2)

        const newPlan = await prisma.training_plan.create({
            data: {
                userId: userId,
                plan_json: planJson,
                plan_text: planText,
                version: newVersion,
            },
        })

        res.status(200).json({ 
            id: newPlan.id,
            version: newPlan.version,
            createdAt: newPlan.createdAt,
        })
        
    } catch (error) {
        console.error('Error generating plan:', error)
        res.status(500).json({ message: 'Failed to generate plan' })
    }
})  



planRouter.get('/current', async (req: Request, res: Response) => {

    try {
        const userId = req.query.userId as string

        if (!userId) {
            return res.status(400).json({ message: 'User ID is required' })
        }

        const plan = await prisma.training_plan.findFirst({
            where: { userId: userId },
            orderBy: { createdAt: 'desc' },
        })
        
        if (!plan) {
            return res.status(404).json({ message: 'No plan found for this user' })
        }

        res.status(200).json({
            id: plan.id,
            userId: plan.userId,
            plan_json: plan.plan_json,
            plan_text: plan.plan_text,
            version: plan.version,
            createdAt: plan.createdAt,
        })

    } catch (error) {
        console.error('Error fetching current plan:', error)
        res.status(500).json({ message: 'Failed to fetch current plan' })
    }
})