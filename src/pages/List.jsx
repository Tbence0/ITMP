import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import '../App.css'
import axios from 'axios'
import React from 'react'

const ListaKomponens = ({ elemek }) => {
  return (
    <div>
      <h1>Termékek adatai:</h1>
      {elemek.length === 0 ? (
        <p>Nincs adat.</p>
      ) : (
        <div className="user-cards">
          {elemek.map((elem) => (
            <div key={elem.id} className="card p-3 mb-3">
              <div><strong>ID:</strong> {elem.id}</div>
              <div><strong>Név:</strong> {elem.name}</div>
              <div className="user-email"><strong>Email:</strong> {elem.email}</div>
              <div className="btn-group mt-2">
                <Link to={`/single/${elem.id}`} className="btn btn-primary bi-eye"></Link>
                <Link to={`/mod/${elem.id}`} className="btn btn-secondary bi bi-pencil-square"></Link>
                <Link to={`/del/${elem.id}`} className="btn btn-danger bi-trash3"></Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export const List = () => {
  const [adatok, setAdatok] = useState([])
 
  useEffect(() => {
    axios.get('https://itmp.sulla.hu/users')
          .then((res) => { setAdatok(res.data);})
          .catch((error) => { console.error('Hiba az adatok lekérésénél:', error); })
}, []);

  return (
    <div className="container">
        <div className="row m-5 p-5 border">
          <ListaKomponens elemek={adatok} />
        </div>
    </div>
  )
}