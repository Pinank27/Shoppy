import React, { useContext } from 'react';
import './RelatedProduct.css';
import Item from '../Item/Item';
import { ShopContext } from '../../Context/ShopContext';

const RelatedProduct = (props) => {
    const { Related_product } = useContext(ShopContext);

    const product_men = [];
    const product_women = [];
    const product_kid = [];

    Related_product.forEach((e) => {
        if (e.P_NO >= 1 && e.P_NO <=4) {
            product_women.push(e);
        }
        if (e.P_NO >=13 && e.P_NO <=16) {
            product_men.push(e);
        }
        if (e.P_NO >= 25 && e.P_NO <= 28) {
            product_kid.push(e);
        }
    });

    return (
        <div className='RelatedProduct'>
            <h1>Related Product</h1>
            <hr />
            <div className="relatedproduct-item">
                {(props.product_id >= 1 && props.product_id <= 12) ? 
                    product_women.map((item, i) => (
                        <Item key={i} id={item.P_NO} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
                    )) 
                    : null}
                {(props.product_id >= 13 && props.product_id <= 24) ? 
                    product_men.map((item, i) => (
                        <Item key={i} id={item.P_NO} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
                    )) 
                    : null}
                {(props.product_id >= 25 && props.product_id <= 36) ? 
                    product_kid.map((item, i) => (
                        <Item key={i} id={item.P_NO} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
                    )) 
                    : null}
            </div>
        </div>
    );
};

export default RelatedProduct;
