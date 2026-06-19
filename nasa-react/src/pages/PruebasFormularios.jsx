import React from 'react'
import PersonaControlado from '../formularios/PersonaControlado'
import PersonaNoControlado from '../formularios/PersonaNoControlado'
import { useState } from 'react';

export default function PruebasFormularios() {
 
    const [mensajeControlado, setMensajeControlado]=useState('');
    //El estado lo mantiene el componente, en este caso el padre
    const [personaControlado, setPersonaControlado]=useState({
        nombre:'Javier',
        apellido:'Rodríguez',
        edad:17,
        salario:4500
    });

    function cambiadoControlado(datos){
        setMensajeControlado("Se ha cambiado algo en el formulario controlado");
        setPersonaControlado(datos);
    }

    function enviadoControlado(datos){
        setMensajeControlado("Se ha pulsado enviar en el formulario controlado");
        setPersonaControlado(datos);
    }

    /* ----------------------------------------------- */
    const [mensajeNoControlado, setMensajeNoControlado]=useState('');
    //El estado no lo mantienen ningún componente (ni padre ni hijo). Los valores se almacenan en el DOM directamente
    //Para que eso quede claro no los dibujo por segunda vez en el componente padre, sino que me limitaré a ponerlos 
    //en al consola 
    const valoresIniciales={
        nombre:'Javier',
        apellido:'Rodríguez',
        edad:17,
        salario:4500
    };

    function enviadoNoControlado(datos){
        setMensajeNoControlado("Se ha pulsado enviar en el formulario NO controlado. Mira la consola");
        console.log(datos);
    }


  return (
    <>
        <h2>Pruebas con formularios básicos</h2>
        <div className="maquetar">
        <div>
            <h2>Formulario controlado</h2>
            <PersonaControlado persona={personaControlado} haCambiado={cambiadoControlado} haEnviado={enviadoControlado}/>
            <p>{mensajeControlado}</p>
            {/*<pre>{JSON.stringify(personaControlado,null, 2)}</pre>*/}
            <div>
                {Object.entries(personaControlado).map(([key,value]) =><p key={key}>{key} = {value}</p>)}
            </div>
        </div>
        <div>
            <h2>Formulario no controlado</h2>
            <PersonaNoControlado persona={valoresIniciales} haEnviado={enviadoNoControlado}/>
            <p>{mensajeNoControlado}</p>
        </div>
        </div>
    </>
  )
}
