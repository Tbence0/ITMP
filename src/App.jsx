import { Routes, Route, NavLink } from 'react-router-dom'
import './App.css'
import {List} from './pages/List.jsx'
import {Mod} from './pages/Mod.jsx'
import {Del} from './pages/Del.jsx'
import {Upd} from './pages/Upd.jsx'
import {Single} from './pages/Single.jsx'
import React from 'react'

export const App = () => {

  
  return (
    <>
     <h1>ITMP Feladat</h1>
      <nav className="d-flex gap-4 p-3 fs-3">
        <NavLink to="/" className="nav-link">
          <i className="bi bi-house-door-fill me-2"></i>
          List
        </NavLink>
        <NavLink to="/upd" className="nav-link">
          <i className="bi bi-upload me-2"></i>
          Upload
        </NavLink>
        
      </nav>

      <Routes>
        <Route path="/" element={<List />} />
        <Route path="/mod/:id" element={<Mod />} />
        <Route path="/del/:id" element={<Del />} />
        <Route path="/upd" element={<Upd />} />
        <Route path="/single/:id" element={<Single />} />
      </Routes>
    </>
  )
}


export default App
