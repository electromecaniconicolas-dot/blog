import React from 'react'
import * as api from '../services/api'

export default function UserList({ users = [], loading, error, onEdit, onReload }) {
  async function handleDelete(id) {
    if (!confirm('¿Eliminar usuario?')) return
    try {
      await api.deleteUser(id)
      onReload()
    } catch (e) {
      alert('Error: ' + e.message)
    }
  }

  if (loading) return <div>Cargando usuarios...</div>
  if (error) return <div className="text-red-600">Error: {error}</div>
  if (!users.length) return <div className="text-gray-500">No hay usuarios aún.</div>

  return (
    <table className="w-full table-auto border-collapse">
      <thead>
        <tr className="text-left border-b">
          <th className="p-2">Nombre</th>
          <th className="p-2">Email</th>
          <th className="p-2">Acciones</th>
        </tr>
      </thead>
      <tbody>
        {users.map(u => (
          <tr key={u.id} className="border-b">
            <td className="p-2">{u.name}</td>
            <td className="p-2">{u.email}</td>
            <td className="p-2">
              <button className="mr-2 px-2 py-1 bg-yellow-400 rounded" onClick={() => onEdit(u)}>Editar</button>
              <button className="px-2 py-1 bg-red-500 text-white rounded" onClick={() => handleDelete(u.id)}>Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
