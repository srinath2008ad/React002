import React from 'react'
import './card.css'

const Card = (props) => {
    return (
        <div className='card'>
            <div className='image-title'>
                <img src={props.products.image} width={200} alt={props.products.name} />
                <h1>{props.products.name}</h1>
            </div>
            <p><b>Ingredients:</b> {props.products.ingredients}</p>
            <p><b>Instructions:</b> {props.products.instructions}</p>
        </div>
    )
}

export default Card
