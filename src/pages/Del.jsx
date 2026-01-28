
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import React from 'react'

const Api = "/api";

export const Del = () => {
	const { id } = useParams()
	const navigate = useNavigate()
	const [user, setUser] = useState(null)
	const [loading, setLoading] = useState(true)
	const [deleting, setDeleting] = useState(false)
	const [error, setError] = useState(null)

	useEffect(() => {
		if (!id) return
		setLoading(true)
		axios.get(`${Api}/users/${id}`)
			.then((res) => setUser(res.data || null))
			.catch((err) => { setError('Hiba a felhasználó betöltésekor.'); console.error(err) })
			.finally(() => setLoading(false))
	}, [id])

	const handleDelete = async () => {
		if (!id) return
		if (!confirm('Biztosan törlöd a felhasználót?')) return
		setDeleting(true)
		setError(null)
		try {
			await axios.delete(`${Api}/users/${id}`)
			navigate('/')
		} catch (err) {
			console.error(err)
			setError('Hiba a törlés során.')
		} finally {
			setDeleting(false)
		}
	}

	
	if (loading) return <div className="p-5 text-center">Betöltés...</div>


	return (
		<div className="container">
			<div className="row m-5 p-4 border">
				<h2 className="mb-3">Felhasználó törlése (ID: {id})</h2>
				{error && <div className="alert alert-danger">{error}</div>}
				{user ? (
					<div>
						<div><strong>Név:</strong> {user.name}</div>
						<div><strong>Email:</strong> {user.email}</div>
						<div className="d-flex gap-2 mt-3">
							<button className="btn btn-danger" onClick={handleDelete} disabled={deleting}>{deleting ? 'Törlés...' : 'Törlés'}</button>
							<button className="btn btn-secondary" onClick={() => navigate(-1)}>Mégse</button>
						</div>
					</div>
				) : (
					<p>Nincs ilyen felhasználó.</p>
				)}
			</div>
		</div>
	)
}

export default Del

