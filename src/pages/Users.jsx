import React, { useState } from 'react'
import useUsers from '../hooks/useUsers'
import UserList from '../components/UserList'
import CreateUser from './CreateUser'
import EditUser from './EditUser'

export default function Users() {
  const { users, setUsers, loading, error, reload } = useUsers()
  const [editingUser, setEditingUser] = useState(null)
  const [showCreate, setShowCreate] = useState(false)

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-medium">Lista de usuarios</h2>
        <div>
          <button
            className="px-3 py-1 bg-blue-600 text-white rounded"
            onClick={() => setShowCreate(s => !s)}
          >{showCreate ? 'Cerrar' : 'Crear usuario'}</button>
        </div>
      </div>

      {showCreate && (
        <CreateUser
          onCreated={(nuevo) => {
            setUsers(prev => [nuevo, ...prev])
            setShowCreate(false)
          }}
        />
      )}

      {editingUser && (
        <EditUser
          user={editingUser}
          onSaved={(updated) => {
            setUsers(prev => prev.map(u => u.id === updated.id ? updated : u))
            setEditingUser(null)
          }}
          onCancel={() => setEditingUser(null)}
        />
      )}

      <UserList
        users={users}
        loading={loading}
        error={error}
        onEdit={(u) => setEditingUser(u)}
        onReload={reload}
      />
    </div>
  )
}
