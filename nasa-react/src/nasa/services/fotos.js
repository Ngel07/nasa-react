const URL_FOTO="https://api.nasa.gov/planetary/apod?api_key=mEuMu23Ik2PPpnb9FZBQUmvrxSCfkEqY4ki5t1R8"

export function getFoto(fecha) {
    return fetch(URL_FOTO + "&date=" + fecha,{method:"get"})
        .then(respuesta=>{
            if (!respuesta.ok) throw new Error();
            else return respuesta.json();}
        )
}

export function getListaFotos(fechaInicio, fechaFin) {
    return fetch(URL_FOTO + "&start_date=" + fechaInicio + "&end_date="+fechaFin,{method:"get"})
        .then(respuesta=>{
            if (!respuesta.ok) throw new Error();
            else return respuesta.json();}
        )
}


/*export async function getFotoV2(fecha) {
    try {
        return (await fetch(URL_FOTO + "&date=" + fecha,{method:"get"})).json();
    }
    catch (error) {
        return "la vida es dura";
    }
}*/ 


