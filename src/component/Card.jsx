import React from 'react'

const Card = (props) => {
  return (
    <div className="card">
      <img src="https://wallpapers.com/images/hd/luffy-1270-x-1270-picture-q8034d16y33oz5yc.jpg" alt=""/>
      <h2>{props.name}</h2>
      <p>{props.description}</p>
    </div>
  )
}

export default Card
