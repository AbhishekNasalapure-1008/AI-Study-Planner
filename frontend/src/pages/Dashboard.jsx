import React from 'react'
import { auth } from '../services/firebase'
import { signOut } from 'firebase/auth'

export default function Dashboard() {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
        <button 
          onClick={() => signOut(auth)}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Topics Completed</h3>
          <p className="text-2xl font-bold mt-2">12 / 24</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Study Streak</h3>
          <p className="text-2xl font-bold mt-2">5 Days</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Readiness Score</h3>
          <p className="text-2xl font-bold mt-2">78%</p>
        </div>
        <div className="p-6 bg-white rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-500 uppercase">Next Session</h3>
          <p className="text-2xl font-bold mt-2">DBMS - 2 PM</p>
        </div>
      </div>
    </div>
  )
}
