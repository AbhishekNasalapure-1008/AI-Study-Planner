import React from 'react'
import { auth } from '../services/firebase'
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth'

export default function Login() {
  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider()
    try {
      await signInWithPopup(auth, provider)
    } catch (error) {
      console.error("Error signing in with Google", error)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="p-10 bg-white rounded-2xl shadow-xl border border-gray-100 text-center">
        <h1 className="text-4xl font-black text-blue-600 mb-2">AI Study Planner</h1>
        <p className="text-gray-500 mb-8">Study smarter, not harder.</p>
        
        <button
          onClick={signInWithGoogle}
          className="flex items-center gap-3 px-8 py-3 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors shadow-sm"
        >
          <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/02/20/google.png" alt="Google" className="w-5 h-5" />
          <span className="font-medium text-gray-700">Continue with Google</span>
        </button>
      </div>
    </div>
  )
}
