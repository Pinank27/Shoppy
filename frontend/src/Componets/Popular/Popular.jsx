import React, { useContext } from 'react'
import './Popular.css'
// import data_product from '../Assets/Popular_data'
import Item from '../Item/Item'
import { ShopContext } from '../../Context/ShopContext'
// import ShopContext from '../../Context/ShopContext';

const Popular = () => {
  const {Popular_data}=useContext(ShopContext)
  return (
    <div className='popular'>
        <h2 data-text-shadow="Popular In Women">Popular In Women</h2>
        <hr />
        <div className="popular-item">
            {Popular_data.map((item,i)=>{
                return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
            })}
        </div>
    </div>
  )
}

export default Popular