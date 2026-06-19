import React from 'react'
import {z} from "zod"
import {useForm} from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod";

export default function PersonaRHF({valorInicial={}, enviarDatos}) {
    const validación=z.object({
        nombre:z.string().trim()
            .min(3, "El nombre es demasiado pequeño")
            .max(50, "Nombre demasiado largo")
            .regex(/^(\p{L}+ ?)+$/iu,"El formato del nombre es incorrecto"),
        apellido:z.string().trim()
            .min(3, "El apellido es demasiado pequeño")
            .max(90, "El apellido demasiado largo"),
        edad:z.coerce.number("No es un número válido")
            .min(10, "Sólo mayores de nueve años")
            .max(150, "Es mentira"),
        fecha:z.string().trim()
            .regex(/^\d{4}-\d{2}-\d{2}$/,"formato de fecha incorrecto"),
        teléfono:z.string().trim()
            .regex(/^\d{9}$/)
    });

    const {register, handleSubmit, formState:{errors}}=useForm({
         resolver:zodResolver(validación),
         defaultValues:valorInicial
    });

    function procesarDatos(losDatos) {
        enviarDatos?.(losDatos);
    }


  return (
    <form onSubmit={handleSubmit(procesarDatos)}>
        <div>
            <label>Nombre</label>
            <input 
                className='gra'
                {...register("nombre")}
            />
            {errors.nombre && <span className='error'>{errors.nombre.message}</span>}
        </div>
        <div>
            <label>Apellidos</label>
            <input 
                className='gra'
                {...register("apellido")}
            />
            {errors.apellido && <span className='error'>{errors.apellido.message}</span>}
        </div>
        <div>
            <label>Teléfono</label>
            <input 
                className='med'
                {...register("teléfono")}
            />
            {errors.teléfono && <span className='error'>{errors.teléfono.message}</span>}
        </div>
        <div>
            <label>Edad</label>
            <input 
                type="number"
                className='peq'
                {...register("edad")}
            />
            {errors.edad && <span className='error'>{errors.edad.message}</span>}
        </div>
        <div>
            <label>Fecha</label>
            <input 
                type="date"
                className='med'
                {...register("fecha")}
            />
            {errors.fecha && <span className='error'>{errors.fecha.message}</span>}
        </div>
        <div>
            <input type="submit" value="Procesar datos"/>
        </div>
        
    </form>
  )
}
