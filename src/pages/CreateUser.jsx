import React from 'react'
import UserForm from '../components/UserForm'
import * as api from '../services/api'

export default function CreateUser({ onCreated }) {
  async function handleSubmit(data, helpers) {
    try {
      const created = await api.createUser(data)
      onCreated(created)
    } catch (e) {
      helpers.setError(e.message)
    }
  }

  return (
    <div className="mb-4">
      <h3 className="font-medium mb-2">Crear usuario</h3>
      <UserForm onSubmit={handleSubmit} />
    </div>
  )
}
