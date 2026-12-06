import type { User } from "@neondatabase/neon-js/auth/types";
import { createContext, useState,useEffect, type ReactNode, useContext, useRef, useCallback } from "react";
import { neon } from "../lib/neon"
import type { trainingPlan, UserProfile } from "../types";
import { api } from "../lib/api";

 
interface AuthContextType {
    user:User | null
    plan: trainingPlan | null
    isLoading: boolean
    saveProfile: (profileData: Omit<UserProfile, 'userId' | 'updatedAt'>,

    ) => Promise<void>
    generatePlan: () => Promise<void>
    refreshData: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | null>(null)


export default function AuthProvider ({children}: {children: ReactNode}){
    const [neonUser, setNeonUser] = useState<any>(null)
    const [plan, setPlan] = useState<trainingPlan | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const isRefreshingRef = useRef(false)


    useEffect(() => {
        async function loadUser() {
        try {
        const result = await neon.auth.getSession();
        if (result && result.data?.user) {
            setNeonUser(result.data.user)
       } else {
       setNeonUser(null)
       setIsLoading(false)
     }
   } catch (err) {
     setNeonUser(null)
     setIsLoading(false)
   }
    
  }

  loadUser()
}, [])



useEffect(() => {
    if (neonUser?.id) {
        refreshData()
    } else {
        setPlan(null)
    }
}, [neonUser?.id])


const refreshData = useCallback(async () => {
    if (!neonUser || isRefreshingRef.current) {
        return
    }
    isRefreshingRef.current = true

    try {




        const planData = await api.getCurrentPlan(neonUser.id).catch(() => null)
        if (planData) {
            setPlan({
                id: planData.id,
                userId: neonUser.id,
                overview: planData.plan_json.overview,
                weeklySchedule: planData.plan_json.weeklySchedule ?? planData.plan_json.weekly_schedule,
                progression: planData.plan_json.progression,
                version: planData.version,
                createdAt: planData.createdAt,
            })
        }
            


    } catch (error) {
        console.error('Error refreshing data:', error)
    } finally {
        isRefreshingRef.current = false
        setIsLoading(false)
    }
}, [neonUser?.id])

async function saveProfile(profileData: Omit<UserProfile, 'userId' | 'updatedAt'>) {
    if (!neonUser) {
        throw new Error("User is not authenticated")
    }

    await api.saveProfile(neonUser.id, profileData)
    await refreshData()
}

async function generatePlan() {
    if (!neonUser) {
        throw new Error("User is not authenticated")
    }

    await api.generatePlan(neonUser.id)
    await refreshData()
}

return (
<AuthContext.Provider 
value={{
    user: neonUser,
    plan,
    isLoading,
    saveProfile,
    generatePlan,
    refreshData
}}
>
{children}
    
</AuthContext.Provider>)}


export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

