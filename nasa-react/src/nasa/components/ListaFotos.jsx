import React from 'react'

//recibe TODA la información, pero SIMULO que sólo recibe un resumen con title y date
export default function ListaFotos({lista=[]}) {

  if (lista.length==0) return <p>No hay información para mostrar.</p>;

  return (
    <div>
      {lista.map((elem,ind)=>
        <p key={ind}>
          {elem.date} / {elem.title}
        </p>
      )}
    </div>
  )
}
