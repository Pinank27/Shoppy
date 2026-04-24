import React from 'react'
import './Breadcrums.css'

const Bredcrums = (props) => {
    const {product} = props;
    if (!product || !product.category) {
      return null; 
    }
  return (
    <div className='breadcrum'>
        HOME<i class="fa-solid fa-arrow-right-long"></i>SHOP<i class="fa-solid fa-arrow-right-long"></i>{product.category}<i class="fa-solid fa-arrow-right-long"></i>{product.name}
    </div>
  )
}

export default Bredcrums