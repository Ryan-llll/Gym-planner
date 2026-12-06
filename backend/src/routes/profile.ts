import {Router, type Request, type Response} from "express"
import { prisma } from "../lib/prisma"

export const profileRouter = Router();



profileRouter.post('/', async (req: Request, res: Response) => {
    try {
        const{userId, ...profileData} = req.body

        if (!userId) {
            return res.status(400).json({ message: 'User ID is required' })
        }
 
        const {
            goal,
            experience,
            days,
            sessions,
            equipment,
            split
        } = profileData

        if (
            !goal ||
            !experience ||
            !days ||
            !sessions ||
            !equipment ||
            !split
        ) {
            return res.status(400).json({ message: 'All fields are required' })
        }
        

        await prisma.user_profile.upsert({
            where: { userId: userId },
            update: {
                goal,
                experience,
                days: parseInt(days),
                sessions: parseInt(sessions),
                equipment,
                split
            },
            create: {
                userId: userId,
                goal,
                experience,
                days: parseInt(days),
                sessions: parseInt(sessions),
                equipment,
                split
            }
        })
        res.status(200).json({ msg: 'success' })
    } catch (error) {
        console.error('Error saving profile:', error)
        res.status(500).json({ message: 'Failed to save' })
    }
})