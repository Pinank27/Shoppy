import React, { useContext } from 'react'
import './Productdisplay.css'
import { ShopContext } from '../../Context/ShopContext'
// import ShopContext from '../../Context/ShopContext';


const Productdisplay = (props) => {
    const {product}=props
    const {addtocart,itemSize} =useContext(ShopContext)
    if (!product || !product.image) {
        return null; 
      }
   

  return (
    <div className='productdisplay'>
        <div className="productdisplay-left">
            <div className="productdisplay-img-list">
                <img src={product.image} alt='productImage'/>
                <img src={product.image} alt='productImage'/>    
                <img src={product.image} alt='productImage'/>    
                <img src={product.image} alt='productImage'/>        
            </div>
            <div className="productdisplay-img">
                <img className='productdisplay-main-img' src={product.image} alt='ProductImage'/>
            </div>
        </div>
        <div className="productdisplay-right">
            <h1>{product.name}</h1>
            <div className="productdisplay-right-star">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <span><i class="fa-solid fa-star"></i></span>
            <p>103</p>
            </div>
            <div className="productdisplay-right-prices">
                <div className="productdisplay-right-price-old">
                    ${product.old_price}
                </div>
                <div className="productdisplay-right-price-new">
                    ${product.new_price}
                </div>
            </div>
            <div className="productdisplay-right-descreption">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, corporis deserunt. Alias nesciunt porro quam reprehenderit ad, quod dolorum nemo ut odit quis ab magni quia doloribus cumque, numquam neque.
            </div>
            <div className="productdisplay-right-size">
            <h1>Select Size</h1>
            <div className="productdisplay-right-sizes">
                <button className='size-button' value='S' onClick={(e)=>{itemSize(e.target.value,product.id)}}>S</button>
                <button className='size-button' value='M' onClick={(e)=>{itemSize(e.target.value,product.id)}}>M</button>
                <button className='size-button' value='L' onClick={(e)=>{itemSize(e.target.value,product.id)}}>L</button>
                <button className='size-button' value='XL' onClick={(e)=>{itemSize(e.target.value,product.id)}}>XL</button>
                <button className='size-button' value='XXL' onClick={(e)=>{itemSize(e.target.value,product.id)}}>XXL</button>
            </div>
            <div className="productdisplay-right-button">
            <button type='submit' onClick={()=>{addtocart(product.id)}} className='right-addtocart-button'>ADD TO CART</button>
            <button type='submit' className='right-buy-button'>BUY</button>
            </div>
        </div>
        </div>
    </div>
  )
}

export default Productdisplay