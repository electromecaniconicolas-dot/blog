import React, { useEffect, useState } from 'react'
import UserForm from '../components/UserForm'
import * as api from '../services/api'

export default function EditUser({ user, onSaved, onCancel }) {
  const [initial, setInitial] = useState(null)

  useEffect(() => {
    setInitial({ name: user.name, email: user.email })
  }, [user])

  async function handleSubmit(data, helpers) {
    try {
      const updated = await api.updateUser(user.id, data)
      onSaved(updated)
    } catch (e) {
      helpers.setError(e.message)
    }
  }

  if (!initial) return null

  return (
    <div className="mb-4">
      <h3 className="font-medium mb-2">Editar usuario</h3>
      <UserForm initialValues={initial} onSubmit={handleSubmit} onCancel={onCancel} showPasswordField={false} />
    </div>
  )
}
