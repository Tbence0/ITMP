import React from 'react'
import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

export const Single = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  
  useEffect(() => {
    if (!id) return
    setLoading(true)
    axios.get(`https://itmp.sulla.hu/users/${id}`)
      .then((res) => setUser(res.data || null))
      .catch((err) => { console.error(err); setError('Hiba a felhasználó betöltésekor.') })
      .finally(() => setLoading(false))
  }, [id])


  if (loading) return <div className="p-5 text-center">Betöltés...</div>
  if (error) return <div className="p-5 text-center text-danger">{error}</div>
  if (!user) return <div className="p-5 text-center">Nincs ilyen felhasználó.</div>


  return (
    <div className="container">
      <div className="row m-4 p-3 border">
        <h2 className="mb-3">Felhasználó részletei</h2>
        <div><strong>ID:</strong> {user.id}</div>
        <div><strong>Név:</strong> {user.name}</div>
        <div><strong>Email:</strong> {user.email}</div>
        {user.car && <div><strong>Autó:</strong> {user.car}</div>}

        <div className="d-flex gap-2 mt-3">
          <Link to={`/mod/${user.id}`} className="btn btn-secondary">Mod</Link>
          <Link to={`/del/${user.id}`} className="btn btn-danger">Del</Link>
          <button className="btn btn-outline-secondary" onClick={() => navigate(-1)}>Vissza</button>
        </div>
      </div>
    </div>
  )
}

export default Single
