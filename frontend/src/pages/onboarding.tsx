import { RedirectToSignIn, SignedIn } from "@neondatabase/neon-js/auth/react"
import { useAuth } from "../context/AuthContext"
import { Card } from "../components/ui/Card"
import { Select } from "../components/ui/Select"
import { useState } from "react"
import { ArrowRight, Loader2 } from "lucide-react"
import { Button } from "../components/ui/Button"
import type { UserProfile } from "../types"
import { useNavigate } from "react-router-dom"



const goalOptions = [
    { value: 'bulk', label: 'Build muscle' },
    { value: 'cut', label: 'Lose fat' },
    { value: 'strength', label: 'Increase strength' },
    { value: 'endurance', label: 'Improve endurance' },
]

const experienceOptions = [
    { value: 'beginner', label: 'Beginner (0-1 year)' },
    { value: 'intermediate', label: 'Intermediate (1-3 years)' },
    { value: 'advanced', label: 'Advanced (3+ years)' },
]

const daysOptions = [
    { value: '2', label: '2 days/week' },
    { value: '3', label: '3 days/week' },
    { value: '4', label: '4 days/week' },
    { value: '5', label: '5 days/week' },
    { value: '6', label: '6 days/week' },
]

const sessionOptions = [
    { value: '30', label: '30 minutes' },
    { value: '45', label: '45 minutes' },
    { value: '60', label: '60 minutes' },
    { value: '90', label: '90 minutes' },
]

const equipmentOptions = [
    {value: 'full_gym', label: 'Full gym'},
    {value: 'home', label: 'Home gym'},
    {value: 'bodyweight', label: 'Bodyweight only'},
]

const splitOptions = [
    {value: 'full_body', label: 'Full body'},
    {value: 'upper_lower', label: 'Upper/Lower'},
    {value: 'push_pull_legs', label: 'Push/Pull/Legs'},
    {value: 'custom', label: 'Let AI decide'},
]


export default function Onboarding() {
    const {user,saveProfile, generatePlan} = useAuth()
    const [formData, setFormData] = useState({
        goal: 'bulk',
        experience: 'intermediate',
        days: '4',
        sessionLength: '60',
        equipment: 'full_gym',
        split: 'push_pull_legs',
    })

        const [isGenerating, setIsGenerating] = useState(false)
        const [error, setError] = useState('')
        const navigate = useNavigate()

    function updateForm( field: string, value: string) {
        setFormData((prev) => ({ ...prev, [field]: value }))
    }



    async function handleQuestionnaire(e: React.SubmitEvent) {
        e.preventDefault()

    


    const profile: Omit<UserProfile, 'userId' | 'updatedAt'> = {
        goal: formData.goal as UserProfile['goal'],
        experience: formData.experience as UserProfile['experience'],
        days: parseInt(formData.days),
        sessions: parseInt(formData.sessionLength),
        equipment: formData.equipment as UserProfile['equipment'],
        split: formData.split as UserProfile['split'],
    }

    try {
        await saveProfile(profile)
        setIsGenerating(true)
        await generatePlan()
        navigate('/profile')
        } catch (error) {
            setError('Failed to save profile. Please try again.')
            setIsGenerating(false)
        }

    }


    if (!user) {
        return <RedirectToSignIn />
    }

    return (
        <SignedIn>
            <div className="min-h-screen pb-12 px-6" style={{ paddingTop: "120px" }}>
            <div className="max-w-xl mx-auto">


            {!isGenerating? <Card variant='bordered' className="p-6">
                <h1 className="text-2xl font-semibold mb-4">Tell Us About Yourself</h1>
                <p className="text-muted mb-6">Help us create the perfect plan for you.</p>
                <form onSubmit={handleQuestionnaire} className="flex flex-col gap-4">
                 <Select
                    id="Goal"                     
                    label="What is your main goal?"
                    options={goalOptions}
                    value={formData.goal}
                    onChange={(e) => updateForm('goal', e.target.value)}
                 />
                 <Select
                    id="Experience"
                    label="What is your experience level?"
                    options={experienceOptions}
                    value={formData.experience}
                    onChange={(e) => updateForm('experience', e.target.value)}
                 />
                 <div className="grid grid-cols-2 gap-4">
                    <Select
                        id="daysPerWeek"
                        label="Days per week"
                        options={daysOptions}
                        value={formData.days}
                        onChange={(e) => updateForm('days', e.target.value)}
                    />
                    <Select
                        id="sessionLength"
                        label="Session length"
                        options={sessionOptions}
                        value={formData.sessionLength}
                        onChange={(e) => updateForm('sessionLength', e.target.value)}
                    />
                </div>
                <Select
                    id="equipment"
                    label="What equipment do you have access to?"
                    options={equipmentOptions}
                    value={formData.equipment}
                    onChange={(e) => updateForm('equipment', e.target.value)}
                />
                <Select
                    id="split"
                    label="What type of split do you prefer?"
                    options={splitOptions}
                    value={formData.split}
                    onChange={(e) => updateForm('split', e.target.value)}
                />
                <Button type="submit" className="flex-1 gap-2 py-3">
                    Generate Plan <ArrowRight className="w-4 h-4" />
                </Button>
                </form>
            </Card> :(
                <Card variant='bordered' className="p-6 flex flex-col items-center gap-4">
                    <Loader2 className="w-12 h-12 text-accent animate-spin" />
                    <h1 className="text-2xl font-semibold">Generating Your Plan</h1>
                    <p className="text-muted text-center">Our AI is generating Your personalized plan...</p>
                </Card>
            )}
            

            </div>
         </div>
        </SignedIn>
    )
    
}