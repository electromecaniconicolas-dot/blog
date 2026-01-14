import React, { useState } from 'react'

export default function UserForm({ initialValues = { name: '', email: '', password: '' }, onSubmit, onCancel, showPasswordField = true }) {
  const [form, setForm] = useState(initialValues)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  function validate() {
    if (!form.name.trim()) return 'El nombre es obligatorio'
    if (!form.email.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) return 'Email inválido'
    if (showPasswordField && (!form.password || form.password.length < 6)) return 'La contraseña debe tener al menos 6 caracteres'
    return null
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const v = validate()
    setError(null)
    if (v) return setError(v)

    setLoading(true)
    try {
      await onSubmit(form, { setError })
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mb-4">
      {error && <div className="text-red-600">{error}</div>}
      <div>
        <label className="block text-sm">Nombre</label>
        <input name="name" value={form.name} onChange={handleChange} className="w-full border p-2 rounded" />
      </div>
      <div>
        <label className="block text-sm">Email</label>
        <input name="email" value={form.email} onChange={handleChange} className="w-full border p-2 rounded" />
      </div>
      {showPasswordField && (
        <div>
          <label className="block text-sm">Contraseña</label>
          <input name="password" type="password" value={form.password} onChange={handleChange} className="w-full border p-2 rounded" />
        </div>
      )}

      <div className="flex gap-2">
        <button type="submit" disabled={loading} className="px-3 py-1 bg-green-600 text-white rounded">{loading ? 'Guardando...' : 'Guardar'}</button>
        {onCancel && <button type="button" onClick={onCancel} className="px-3 py-1 bg-gray-300 rounded">Cancelar</button>}
      </div>
    </form>
  )
}
