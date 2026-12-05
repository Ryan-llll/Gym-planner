import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/home"
import Onboarding from "./pages/onboarding"
import Profile from "./pages/profile"
import Auth from "./pages/auth"
import Account from "./pages/account"
import Navbar from "./components/layout/Navbar"
import { NeonAuthUIProvider } from '@neondatabase/neon-js/auth/react'
import { neon } from "./lib/neon"
import AuthProvider from "./context/AuthContext"

function App() {
  return (
    <NeonAuthUIProvider authClient={neon.auth} defaultTheme="dark">
      <AuthProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col">
            <Navbar /> 
            <main>
              <Routes>
                <Route index element={<Home />} />
                <Route path='/onboarding' element={<Onboarding />} />
                <Route path='/profile' element={<Profile />} />
                <Route path='/Auth/:pathname' element={<Auth />} />
                <Route path='/Account/:pathname' element={<Account />} />
              </Routes>
            </main>
          </div>
        </BrowserRouter>
      </AuthProvider>
    </NeonAuthUIProvider>
  )
}

export default App
