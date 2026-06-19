import React from 'react'
import { useState } from 'react';

export default function Pruebas() {

  const [valor, setValor]=useState("");

  function hanEscritoAlgo(evento) {
     setValor(evento.target.value);
  }

  return (
    <>
    <h2>Pruebas variadas</h2>
    <p>Pariatur ut tempor Lorem tempor eu culpa velit anim. Proident id qui dolor exercitation nulla excepteur magna. Eiusmod et duis Lorem tempor sit ullamco elit. Quis laborum tempor in magna sint occaecat deserunt laboris ipsum mollit anim exercitation excepteur.</p>
    <p><input type="date" onChange={hanEscritoAlgo}/></p>
     <p>{valor?`El valor es ${valor}`:"No hay nada"}</p>
     <p>{valor?"El valor es "  + valor:"No hay nada"}</p>
    </>
  )
}
