import React, { useRef, useState } from 'react'
import DetalleFoto from '../nasa/components/DetalleFoto';

export default function VerFotoCutre() {
  const URL_FOTO="https://api.nasa.gov/planetary/apod?api_key=mEuMu23Ik2PPpnb9FZBQUmvrxSCfkEqY4ki5t1R8"
  const referencia=useRef(null);

  const [esperando, setEsperando]=useState(false);
  const [error, setError]=useState(false);
  const [foto, setFoto]=useState(null);



  function solicitarFoto(evento) {
    //console.log(referencia.current.value);
    setEsperando(true);
    setError(false);
    setFoto(null);

    fetch(URL_FOTO + "&date=" + referencia.current.value,{method:"get"})
    .then(respuesta=>{
      if (!respuesta.ok) setError(true);
      else return respuesta.json();
    })
    .then(dato=>{
      setFoto(dato);
      console.log(dato);
    })
    .catch(e=>setError(true))
    .finally(()=>{
      setEsperando(false);
    })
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
      {foto && <DetalleFoto foto={foto}/>}
    
    </>
  )
}
