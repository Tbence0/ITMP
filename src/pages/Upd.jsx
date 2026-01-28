import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Api = "/api";

export const Upd = () => {
	const navigate = useNavigate()
	const [form, setForm] = useState({ name: '', email: '', car: '' })
	const [saving, setSaving] = useState(false)
	const [error, setError] = useState(null)

	const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

	const handleSubmit = async (e) => {
		e.preventDefault()
		setSaving(true)
		setError(null)
		try {
			await axios.post(`${Api}/users`, form)
			navigate('/')
		} catch (err) {
			console.error(err)
			setError('Hiba a feltöltés során.')
		} finally {
			setSaving(false)
		}
	}

	return (
		<div className="container">
			<div className="row m-5 p-4 border">
				<h2 className="mb-3">Új felhasználó feltöltése</h2>
				{error && <div className="alert alert-danger">{error}</div>}
				<form onSubmit={handleSubmit} className="w-100">
					<div className="mb-3">
						<label className="form-label">Név</label>
						<input name="name" value={form.name} onChange={handleChange} className="form-control" required />
					</div>
					<div className="mb-3">
						<label className="form-label">Email</label>
						<input name="email" value={form.email} onChange={handleChange} type="email" className="form-control" required />
					</div>
					<div className="mb-3">
						<label className="form-label">Autó (opcionális)</label>
						<input name="car" value={form.car} onChange={handleChange} className="form-control" />
					</div>
					<div className="d-flex gap-2">
						<button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Feltöltés...' : 'Feltöltés'}</button>
						<button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Mégse</button>
					</div>
				</form>
			</div>
		</div>
	)
}

export default Upd

