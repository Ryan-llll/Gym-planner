import type { User } from "@neondatabase/neon-js/auth/types";
import { createContext, useState,useEffect, type ReactNode, useContext } from "react";
import { neon } from "../lib/neon"


interface AuthContextType {
    user:User | null
    isLoading: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)


export default function AuthProvider ({children}: {children: ReactNode}){
    const [neonUser, setNeonUser] = useState<any>(null)
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        async function loadUser() {
        try {
        const result = await neon.auth.getSession();
        if (result && result.data?.user) {
            setNeonUser(result.data.user)
        } else {
            setNeonUser(null)
        } 
    } catch (err) {
        setNeonUser(null);
    } finally {
        setIsLoading(false);
    }
    
  }

  loadUser();
}, []);

return <AuthContext.Provider value={{user: neonUser, isLoading}}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}