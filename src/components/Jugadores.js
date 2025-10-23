import React, { Component } from 'react'


export default class Jugadores extends Component {
  render (){
  cosnt Jugadores = ({jugadores,loading}) =>{
    if(loading){
      return(
        <div className='text-center my-4'>
          <div>
            <span>cargando</span>
            </div>
            <p>Buscando Jugadores</p>
        </div>
      )
    }
    if(!jugadores || jugadores.length === 0){
      <div>
        <div>
          <h2>No se encontraron Jugadores</h2>
          <p>Usa el buscador para los jugadores</p>
        </div>
      </div>
    }
    return(
      <div>
        <div>
          <h4>Lista de Jugadores</h4>
        </div>
        <div>
          <table className='table table-info'> 
      <thead> 
        <tr> 
          <th>Imagen</th> 
          <th>Nombre</th> 
          <th>Posición</th> 
          <th>Pais</th> 
        </tr> 
      </thead> 
      <tbody> 
        {jugadores.map((jugador) =>{
          <tr key={jugador.id}></tr>
          <td>{jugador.imagen ? (
            <img src={jugador.imagen} alt={jugador.nombre}></img>
          </td>
          )}
            <td>{jugadores.nombre}</td>
            <td>{jugadores.posicion}</td>
            <td>{jugadores.pais}</td>
        } 
      </tbody> 

    </table> 
        </div>
      </div>
      )
    }
  }

