import React from 'react'
import PersonaRHF from '../formularios/PersonaRHF'

export default function VerPersona() {
  const valorInicial={
    nombre: "Javier",
    apellido:"Rodríguez",
    edad:89,
    fecha:"2009-04-12",
    teléfono:"900100010"
  }

  function verLosDatos(datos) {
    console.log(datos);
  }

  return (
    <>
      <h2>Ejemplo de un formulario real</h2>
      <p>Debes instalar</p>
      <ul>
        <li>npm install react-hook-form</li>
        <li>npm install zod</li>
        <li>npm install @hookform/resolvers </li>
      </ul>

      <PersonaRHF valorInicial={valorInicial} enviarDatos={verLosDatos}/>
    </>
  )
}
