import React from 'react'

export default function PersonaControlado({persona, haCambiado, haEnviado}) {
    //El estado no lo tiene este componente, sino el componente padre. Pero lo hagas como lo hagas,
    //el estado mostrado por el formulario está CONTROLADO por un componente (aunque no sea el que dibuja los controles)

    function procesarCambio(e) {
        haCambiado?.({
            ...persona,
            [e.target.name]:e.target.value
        });
    }

    function procesarEnvío(e) {
        e.preventDefault();
        haEnviado?.(persona);
    }

    return (
    <form onSubmit={procesarEnvío}>
        <div>
            <label>Nombre</label>
            <input type="text" name="nombre"  value={persona?.nombre} onChange={procesarCambio} className='gra'/>
        </div>

        <div>
            <label>Apellido</label>
            <input type="text" name="apellido" value={persona?.apellido} onChange={procesarCambio} className='gra'/>
        </div>

        <div>
            <label>Edad</label>
            <input type="number" name="edad" value={persona?.edad} onChange={procesarCambio} className='peq'/>
        </div>

        <div>
            <label>Salario</label>
            <input type="number" name="salario" value={persona?.salario} onChange={procesarCambio} className='med'/>
        </div>

        <div>
            <input type="submit" value="Procesar"/>
        </div>
    </form>
    )
}
