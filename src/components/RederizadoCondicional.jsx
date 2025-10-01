import React from 'react'
import { useState } from 'react'

const RederizadoCondicional = () => {
    const [messageCount, setMessageCount] = useState(0)
    const incrementar = () => setMessageCount(prev=>prev +1)
    const decrementar = ()=>setMessageCount(prev=>Math.max(prev-1,0))

    const mensajeStyle = {
        height: '24px',
        border: '1px solid white',
        padding: '4px',
        color: messageCount > 10 ? 'red' : 'white'
    }
  return (
    <>
    <div>
        <h2>Notificaciones</h2>
        <button onClick={incrementar}> + Mensaje</button>
        <button onClick={decrementar}> - Mensaje</button>
        {messageCount > 0 && (
                <p style={mensajeStyle}>Tienes {messageCount} mensajes sin leer</p>
            )
        }
    </div>
    </>
  )
}

export default RederizadoCondicional