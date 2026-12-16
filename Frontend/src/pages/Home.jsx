import { signInWithPopup } from 'firebase/auth'
import React, { useState} from 'react'
import { auth, googleProvider } from '../../utils/firebase'
import api from '../../utils/axios'
import { FcGoogle } from "react-icons/fc";
import { useDispatch, useSelector } from 'react-redux';
import { setUserdata } from '../redux/userSlice';
import SideBar from '../components/SideBar';
import ChatArea from '../components/ChatArea';
import Artifact from '../components/Artifact';

function Home() {
    const [loginError, setLoginError] = useState("")
    const [loading, setLoading] = useState(false)
    const {userData}=useSelector(state=>state.user)
    const dispatch=useDispatch()
    const handleLogin = async (token) => {
    const { data } = await api.post(
        "/api/auth/login",
        { token }
    )

    dispatch(setUserdata(data))
}

const googleLogin = async () => {
    try {
        setLoading(true)
        setLoginError("")

        const result = await signInWithPopup(
            auth,
            googleProvider
        )

        console.log("Firebase login successful:", result.user.email)

        const token = await result.user.getIdToken()

        console.log("Firebase token generated successfully")

        await handleLogin(token)

        console.log("Backend login successful")

    } catch (error) {
        console.error("LOGIN ERROR:", error)
        console.error("ERROR CODE:", error.code)
        console.error("ERROR MESSAGE:", error.message)

        setLoginError(
            error.response?.data?.message ||
            error.message ||
            "Login failed. Please try again."
        )
    } finally {
        setLoading(false)
    }
}
    return (
        <div className='h-screen  flex bg-[#0d0f14] text-white overflow-hidden'>

<SideBar/>
<ChatArea/>
<Artifact/>




{!userData &&   <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur'>
                <div className='w-[340px] bg-[#13151c] border border-white/[0.08] rounded-2xl p-7 flex flex-col gap-5'>
                    <div className='flex flex-col gap-1'>
                        <h2 className='text-[17px] font-semibold text-slate-100 tracking-tight'>Welcome to ClusterAI</h2>
                        <p className='text-[13px] text-slate-500'>Please login to continue using the app.</p>
                    </div>

                    <button
    disabled={loading}
    className="w-full flex items-center justify-center gap-3 py-[11px] rounded-xl text-sm font-medium text-black bg-white hover:bg-gray-200 transition-all cursor-pointer disabled:opacity-50"
    onClick={googleLogin}
>
    <FcGoogle size={15} />

    {loading ? "Signing in..." : "Continue With Google"}
</button>

{loginError && (
    <p className="text-red-400 text-xs mt-2">
        {loginError}
    </p>
)}
                </div>
            </div>}
          
        </div>
    )
}

export default Home
