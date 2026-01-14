import React from 'react'
import Users from './pages/Users'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h1 className="text-2xl font-semibold mb-4">Mi CRUD React - Usuarios</h1>
        <Users />
      </div>
    </div>
  )
}
