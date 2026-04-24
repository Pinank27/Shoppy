import React, { useContext } from 'react';
// import ShopContext from '../Context/ShopContext';
import { useParams } from 'react-router-dom';
import Bredcrums from '../Componets/Breadcrums/Bredcrums';
import {ShopContext} from '../Context/ShopContext'; 
// import all_product from '../Componets/Assets/all_product';
import Productdisplay from '../Componets/ProductDisplay/Productdisplay';
import DescriptionBox from '../Componets/DescriptionBox/DescriptionBox';
import RelatedProduct from '../Componets/RelatedProduct/RelatedProduct';

const Product = () => {
  const {all_data}=useContext(ShopContext)
  const {productId} = useParams();
  const product=all_data.find((e)=> e.id === Number(productId));
  // console.log(product)
  return (
    <div>
      <Bredcrums product={product}/>
      <Productdisplay product={product}/>
      <DescriptionBox/>
      <RelatedProduct product_id={Number(productId)}/>
    </div>
  )
}

export default Product