import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import React from 'react'

const Api = "/api";


export const Mod = () => {
	const { id } = useParams()
	const navigate = useNavigate()
	const [form, setForm] = useState({ name: '', email: '' })
	const [loading, setLoading] = useState(true)
	const [saving, setSaving] = useState(false)
	const [error, setError] = useState(null)


	useEffect(() => {
		if (!id) return
		setLoading(true)
		axios.get(`${Api}/users/${id}`)
			.then((res) => {
				const data = res.data || {}
				setForm({ name: data.name || '', email: data.email || '' })
			})
			.catch((err) => {
				setError('Hiba a felhasználó betöltésekor.')
				console.error(err)
			})
			.finally(() => setLoading(false))
	}, [id])


	const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })


	const handleSubmit = async (e) => {
		e.preventDefault()
		setSaving(true)
		setError(null)
		try {
			await axios.put(`${Api}/users/${id}`, form)
			navigate('/')
		} catch (err) {
			console.error(err)
			setError('Hiba a mentés során.')
		} finally {
			setSaving(false)
		}
	}


	if (loading) return <div className="p-5 text-center">Betöltés...</div>


	return (
		<div className="container">
			<div className="row m-5 p-4 border">
				<h2 className="mb-3">Felhasználó szerkesztése (ID: {id})</h2>
				{error && <div className="alert alert-danger">{error}</div>}
				<form onSubmit={handleSubmit} className="w-100">
					<div className="mb-3">
						<label className="form-label">Név</label>
						<input name="name" value={form.name} onChange={handleChange} className="form-control" />
					</div>
					<div className="mb-3">
						<label className="form-label">Email</label>
						<input name="email" value={form.email} onChange={handleChange} className="form-control" />
					</div>
					<div className="d-flex gap-2">
						<button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Mentés...' : 'Mentés'}</button>
						<button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Mégse</button>
					</div>
				</form>
			</div>
		</div>
	)
}

export default Mod