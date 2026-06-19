import React from 'react'

export default function DetalleFoto({foto}) {

  if (foto) {
    let dibujo="";
    if (foto.media_type=="image") dibujo=<img src={foto.url}/>;
    else dibujo=<iframe  width="800" height="450" src={foto.url}></iframe>;

    return (
    <>
      <h2>{foto.date} / {foto.title}</h2>
      <p>{foto.explanation}</p>
      {/*foto.media_type=="image"?
        <img src="{foto.url}"/>
      :
        <iframe  width="800" height="450" src="{foto.url}"></iframe>
      */} 
      {dibujo}
    </>
    )
  }
  else return <h2>No hay foto seleccionada</h2>
}
