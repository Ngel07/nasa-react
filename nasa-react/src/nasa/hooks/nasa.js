import { useEffect, useState } from "react";
import { getFoto, getListaFotos } from "../services/fotos";

//Presupongo que fecha es un ESTADO que alguien me pasa
export function useLeerFoto(fecha) {
    const [esperando, setEsperando]=useState(false);
    const [error, setError]=useState(false);
    const [foto, setFoto]=useState(null);

    useEffect(()=>{
        if (fecha==null) return;

        setEsperando(true);
        setError(false);
        setFoto(null);

        getFoto(fecha)
            .then(dato=>setFoto(dato))
            .catch(e=>setError(true))
            .finally(()=>setEsperando(false));
    },[fecha]);

    return {esperando, error, foto};
}

//presupongo que las fechas son ESTADOS
export function useLeerRangoFotos(fechaInicio, fechaFin) {
    const [esperando, setEsperando]=useState(false);
    const [error, setError]=useState(false);
    const [lista, setLista]=useState(null);

    useEffect(()=>{
        if (fechaInicio==null) return;
        if (fechaFin==null) return;

        setEsperando(true);
        setError(false);
        setLista(null);

        getListaFotos(fechaInicio, fechaFin)
            .then(dato=>setLista(dato))
            .catch(e=>setError(true))
            .finally(()=>setEsperando(false));
    },[fechaInicio, fechaFin]);

    return {esperando, error, lista};
}