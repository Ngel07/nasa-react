import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Inicio from '../pages/Inicio'
import VerFoto from '../pages/VerFoto'
import Pruebas from '../pages/Pruebas'
import VerLista from '../pages/VerLista'
import NoEncontrado from '../pages/NoEncontrado'
import Plantilla from '../templates/Plantilla'
import PruebasFormularios from '../pages/PruebasFormularios'
import VerPersona from '../pages/VerPersona'

export default function Rutas() {
  return (
    <Routes>
        <Route element={<Plantilla/>}>
            <Route path='/inicio' element={<Inicio/>}/>
            <Route path='/pruebas' element={<Pruebas/>}/>
            <Route path='/formularios' element={<PruebasFormularios/>}/>
            <Route path='/verfoto' element={<VerFoto/>}/>
            <Route path='/verlista' element={<VerLista/>}/>
            <Route path='/persona' element={<VerPersona/>}/>
            <Route index element={<Inicio/>}/>
            <Route path='*' element={<NoEncontrado/>}/>
        </Route>
    </Routes>
  )
}
