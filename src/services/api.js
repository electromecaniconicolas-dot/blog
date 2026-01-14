const BASE = 'http://localhost:8080/api'

export async function getUsers() {
  const res = await fetch(`${BASE}/users`)
  if (!res.ok) throw new Error('Error al obtener usuarios')
  return res.json()
}

export async function getUser(id) {
  const res = await fetch(`${BASE}/users/${id}`)
  if (!res.ok) throw new Error('Usuario no encontrado')
  return res.json()
}

export async function createUser(user) {
  const res = await fetch(`${BASE}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Error al crear usuario')
  return data
}

export async function updateUser(id, user) {
  const res = await fetch(`${BASE}/users/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(user),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Error al actualizar usuario')
  return data
}

export async function deleteUser(id) {
  const res = await fetch(`${BASE}/users/${id}`, {
    method: 'DELETE',
  })
  if (!res.ok) {
    const data = await res.json()
    throw new Error(data.message || 'Error al eliminar usuario')
  }
  return true
}
