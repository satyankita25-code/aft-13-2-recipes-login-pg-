import React from 'react'
import { data } from '../data/data'

function Card(props) {
  return (
    <div
      className='cards'
      style={props.isPopular ? {
        border: '2px solid blue',
      } : undefined}
    >
      {props.isPopular && (
        <h4 style={{
          background: 'blue',
          marginTop: '-20px',
          color: 'white',
          padding: '2px 6px',
          fontSize: '12px',
          fontWeight: 'bold',
          width: '100px',
          marginLeft: '80px'
        }}>
          MOST POPULAR
        </h4>
      )}

      <h1>{props.tag}</h1>
      <p><span>{props.price}</span> /mo</p>
      <p>✔️ {props.users}</p>
      <p>✔️ {props.pojects}</p>
      <p>✔️ {props.type}</p>

      <button 
      style={props.isPopular ? {
        background: 'blue',
        border: " 1px solid blue",
        color: "white"
      } : undefined}
      >Choose Plan</button>
    </div>
  )
}

export default Card
