import React, { useEffect } from 'react'
import ListaFotos from '../nasa/components/ListaFotos'
import { useState } from 'react';
import { useLeerRangoFotos } from '../nasa/hooks/nasa';

export default function VerLista() {

  const [fechas, setFechas]=useState({inicio:null, fin:null});
  const {lista, esperando, error}=useLeerRangoFotos(fechas.inicio, fechas.fin);

  function haCambiado(evento) {
    //console.log(evento.target.value);
    //console.log(evento.target.name);

    //console.log("---------> ANTES");
    //Los cambios de estado NO son síncronos. Es una solicitud
    //que se añade a una "cola de solicitudes"
    setFechas({
      ...fechas,
      [evento.target.name]:evento.target.value
    });
    //console.log("---------> DESPUÉS");
    //console.log(fechas);
    //AQuí NO puedes poner la petición al servidor

  }

  /*useEffect(()=>{
    //console.log("-----------> ACABA DE PROCESAR LA PETICIÓN")
    //console.log(fechas);
    //AQUÍ SÍ que harás la petición al servidor

  },[fechas]);*/



  return (
    <>
      <h1>Rango de fotos</h1>
      <p>Sint adipisicing cillum ex do. Eiusmod cupidatat minim dolore aute culpa consequat do magna elit est minim. Cillum occaecat aute ipsum ipsum elit voluptate ipsum ipsum aute elit in Lorem dolore. Quis elit eiusmod officia ea elit officia eiusmod mollit labore. Occaecat irure do aute voluptate est esse exercitation minim. Ex tempor qui quis consectetur tempor qui veniam cupidatat velit fugiat anim laborum enim. Exercitation sit fugiat duis minim tempor labore voluptate ea duis ipsum.</p>
      <p>Vamos a ver cosas raras porque está mal escrito.NECESITAMOS envolver
        esos dos campos en un formulario, y hacer sólo la petición cuando lo 
        solicitemos desde el formulario
      </p>
      <p>
        <input type="date" value={fechas.inicio} name="inicio" onChange={haCambiado}/>
        <input type="date" value={fechas.fin} name="fin" onChange={haCambiado}/>
        <button>Ver lista de fotos</button>
      </p>
      {esperando && <p>Esperando los datos...</p>}
      {error && <p className='error'>Error de datos</p>}
      {lista && <ListaFotos lista={lista}/>}
 
    </>
  )
}
