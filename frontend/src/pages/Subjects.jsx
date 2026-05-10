import React, { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { getSubjects, createSubject, deleteSubject } from '../services/api'
import { Plus, Trash2 } from 'lucide-react'

export default function Subjects() {
  const { user } = useAuth()
  const [subjects, setSubjects] = useState([])
  const [newName, setNewName] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchSubjects()
    }
  }, [user])

  const fetchSubjects = async () => {
    try {
      const response = await getSubjects(user.uid)
      setSubjects(response.data)
    } catch (error) {
      console.error("Error fetching subjects", error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddSubject = async (e) => {
    e.preventDefault()
    if (!newName.trim()) return

    try {
      await createSubject({
        name: newName,
        user_id: user.uid,
        color: '#3b82f6'
      })
      setNewName('')
      fetchSubjects()
    } catch (error) {
      console.error("Error creating subject", error)
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteSubject(id)
      fetchSubjects()
    } catch (error) {
      console.error("Error deleting subject", error)
    }
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">My Subjects</h1>
      
      <form onSubmit={handleAddSubject} className="mb-8 flex gap-2">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Enter subject name (e.g. Operating Systems)"
          className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus size={20} /> Add
        </button>
      </form>

      {loading ? (
        <p>Loading subjects...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {subjects.map((subject) => (
            <div 
              key={subject._id}
              className="p-6 bg-white rounded-xl shadow-sm border border-gray-100 flex justify-between items-center"
            >
              <div>
                <h3 className="font-bold text-lg">{subject.name}</h3>
                <p className="text-gray-500 text-sm">0 topics</p>
              </div>
              <button 
                onClick={() => handleDelete(subject._id)}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
