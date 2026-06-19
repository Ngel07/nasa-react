import React, { useRef, useState } from 'react'
import DetalleFoto from '../nasa/components/DetalleFoto';
import { useLeerFoto } from '../nasa/hooks/nasa';

export default function VerFoto() {
   const referencia=useRef(null);
   const [fecha, setFecha]=useState(null);
  
   const {esperando, error, foto}=useLeerFoto(fecha)

   function solicitarFoto() {
      console.log(referencia);
      setFecha(referencia.current.value);
   }

  return (
    <>
      <h2>Foto del día</h2>
      <p>Fugiat laborum eu commodo mollit non adipisicing. Consectetur qui ea aliqua nulla sunt irure eiusmod cupidatat nulla dolore adipisicing qui. Sunt dolor do do officia incididunt magna est magna Lorem enim minim commodo sint officia. Labore officia esse exercitation eiusmod veniam cillum voluptate dolore consectetur quis ea do nisi. Ad nostrud sint non eu adipisicing sint laborum exercitation.</p>
      <p>
        <input type="date" ref={referencia}/>
        <button onClick={solicitarFoto}>Ver foto</button>
      </p>
      {esperando && <p>Esperando Respuesta...</p>}
      {error && <p className='error'>Se ha producido un error</p>}
      {foto!=null && <DetalleFoto foto={foto}/>}
    
    </>
  )
}
