import {Router, type Request, type Response} from "express";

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
            sessionLength,
            equipment,
            split
        } = profileData

        if (
            !goal ||
            !experience ||
            !days ||
            !sessionLength ||
            !equipment ||
            !split
        ) {
            return res.status(400).json({ message: 'All fields are required' })
        }
        


    } catch (error) {
        console.error('Error saving profile:', error)
        res.status(500).json({ message: 'Failed to save' })
    }
})