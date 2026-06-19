import React from 'react'
import { useRef } from 'react';

export default function PersonaNoControlado({persona, haEnviado}) {
  //El contenido del formulario está en sus controles. Salvo un valor inicial "por defecto" los cambios se guardan en los
  //"value" de los controles, y se leen de ahí cuando es necesario (por ejemplo al pulsar el submit)

  //Como en el caso anterior el componente está diseñado para se dibujado dentro de otro, por lo que es el componente padre
  //el que decide qué hacer con esos valores.
    const nombreRef = useRef();
    const apellidoRef = useRef();
    const edadRef = useRef();
    const salarioRef = useRef();

    function procesarEnvío(e) {
        e.preventDefault();

        const datos = {
            nombre: nombreRef.current.value,
            apellido: apellidoRef.current.value,
            edad: edadRef.current.value,
            salario: salarioRef.current.value,
        };

        haEnviado?.(datos);
    }

  return (
    <form onSubmit={procesarEnvío}>
      <div>
        <label>Nombre</label>
        <input type="text" defaultValue={persona?.nombre} ref={nombreRef} />
      </div>

      <div>
        <label>Apellido</label>
        <input type="text" defaultValue={persona?.apellido} ref={apellidoRef} />
      </div>

      <div>
        <label>Edad</label>
        <input type="number" defaultValue={persona?.edad} ref={edadRef} />
      </div>

      <div>
        <label>Salario</label>
        <input type="number" defaultValue={persona?.salario} ref={salarioRef} />
      </div>
      <div>
        <input type="submit" value="Procesar"/>
      </div>
    </form>
  )
}
