import React, { Component, useState } from 'react'

export default class Buscador extends Component {
  const Buscador ({equipos, onBuscarPorNombre, onBuscarPorEquipo, loading})=>{
  const [nombreJugador, setNombreJugador] = useState('');
  const [equipoSeleccionado, setEquipoSelecionado]= useState('');
  cosnt handleBuscarPorNombre = (e) =>{
    e.preventDefault();
    onBuscarPorNombre(nombreJugador)
  }
  const handleBuscarPorEquipo = (e) =>{
    const equipoId = e.target.value;
    setEquipoSelecionado(equipoId);
    if(equipoId){
      onBuscarPorEquipo(equipoId)
    }
  }
  const handleLimpiar =() =>{
    setNombreJugador();
    setEquipoSelecionado();
  }
  return(
    <div>
    <div>
    <div> 
      <form onSubmit={handleBuscarPorNombre}>
      <div>
      <label>
      <strong>Nombre del jugador</strong>
      </label>
      <input type='text' 
        className='form-control' 
        id='nombreJugador'
        value={nombreJugador}
        onChange={(e)=>{
          setNombreJugador(e.target.value)}
        } />
        <button type='submit' disabled={loading || !nombreJugador.jugador.trim()}
        {loading ? 'Buscando..': 'Buscar por nombre'}>
        </button>
        </form>
        </div>
        <div>
        <div>
          <label htmlFor="equipoSelect">
            <strong>Buscar por equipo</strong>
          </label>
          <input type='text' 
        className='form-control' 
        id='equipoSelect'
        value={equipoSeleccionado}
        onChange={(e)=>{
          setNombreJugador(e.target.value)}
        } />
        <option value="">Selecciona una opcion</option>
        {equipoI}
        </div>

        </div>
        
        </div>
        

      
      </div>
  )
  }
  render() {
    return (
      <div>
       
      </div>
    )
  }
}
