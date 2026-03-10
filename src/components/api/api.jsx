import React, { useEffect } from 'react'
import Card from '../card/card'
import './api.css'

  

const Api = () => {
  var [skip,setskip]= React.useState(0);

  var [products, setProducts] = React.useState([])
  useEffect(() => {
    fetch(`https://dummyjson.com/recipes?limit=10&skip=${skip}`)
      .then((res) => res.json())
      .then((data) => setProducts(data.recipes))
  }, [skip])

  return (
    <div>
      <div className='cards'>
        {products.map((product, key) => {
          return <Card products={product} key={key} />
        })}
      </div>
      <div id="prev-next">
        <button id="prev" onClick = {()=>{setskip(skip-10)}}>Prev</button>
        <button id="next" onClick = {()=>{setskip(skip+10)}}>Next</button>
      </div>
    </div>
  )
}

export default Api
