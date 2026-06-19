import React from 'react'
import { Outlet, Link } from 'react-router-dom'

export default function Plantilla() {
  return (
    <>
      <header>
        <h1>Fotos de la NASA</h1>
      </header>

      <nav>
        <ul>
          <li><Link to="/inicio">Incio</Link></li>
          <li><Link to="/pruebas">Pruebas</Link></li>
          <li><Link to="/formularios">Formularios</Link></li>
          <li><Link to="/verfoto">Ver foto</Link></li>
          <li><Link to="/verlista">Listado de fotos</Link></li>
          <li><Link to="/persona">Persona</Link></li>
        </ul>
      </nav>

      <main>
        <Outlet/>
      </main>

      <footer>
        <p>Javier Rodríguez &copy; 2026</p>
      </footer>
    </>
  )
}
