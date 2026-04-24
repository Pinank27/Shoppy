// import React, { useContext } from 'react'
// import './Css/ShopCategory.css'
// import { ShopContext } from '../Context/ShopContext'
// // import dropdown_icon from '../Componets/Assets/dropdown_icon.png'
// import Item from '../Componets/Item/Item'
// // import all_product from '../Componets/Assets/all_product'
// import { useParams } from 'react-router-dom'




// function ShopCategory(props) {
//   const {all_data}=useContext(ShopContext)
//   const {c}=useParams()
//   console.log(c)
//   return (
//     <div className='shop-category'>
//         <img className='shopcategory-banner' src={props.banner} alt="categorybanner" />
//         <div className="shopecategory-indexSort">
//           <p>
//             <span>Showing 1-12</span> out of 36 product
//           </p>
//           <div className="shopecategory-sort">
//             <select className='selectoption' name="" id="">
//               <option selected disabled hidden>Sort by</option>
//               <option value="Price">Price</option>
//               <option value="Color">Color</option>
//             </select>
//             {/* Sort by <img src={dropdown_icon} alt="dropdownIcon" /> */}
//           </div>
//         </div>
//         <div className="shopcategory-product">
//           {all_data.map((item,i)=>{
//             if(props.category===item.category){
//                  return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
//             }
//             else{
//               return null;
//             }
//           })}
//         </div>
//         <div className="shopcategory-loadmore">
//             Explore More
//         </div>
//     </div>
//   )
// }

// export default ShopCategory






// import React, { useContext, useState } from 'react';
// import './Css/ShopCategory.css';
// import { ShopContext } from '../Context/ShopContext';
// import Item from '../Componets/Item/Item';
// import { useParams } from 'react-router-dom';

// function ShopCategory(props) {
//   const { all_data } = useContext(ShopContext);
//   const { c } = useParams();
//   const [selectedFilter, setSelectedFilter] = useState('');

//   const handleFilterChange = (e) => {
//     setSelectedFilter(e.target.value);
//   };

//   const filteredData = all_data.filter((item) => {
//     if (props.category === item.category) {
//       switch (selectedFilter) {
//         case 'above150':
//           return item.new_price > 150;
//         case 'below150':
//           return item.new_price < 150;
//         case 'above100':
//           return item.new_price > 100;
//         case 'below100':
//           return item.new_price < 100;
//         case 'between100and200':
//           return item.new_price >= 100 && item.new_price <= 200;
//         case 'Clear':
//           return true; // Placeholder
//         default:
//           return true; // Show all items if no filter is applied
//       }
//     }
//     return false;
//   });

//   return (
//     <div className='shop-category'>
//       <img className='shopcategory-banner' src={props.banner} alt="categorybanner" />
//       <div className="shopecategory-indexSort">
//         <p>
//           <span>Showing {filteredData.length}</span> out of {all_data.length} products
//         </p>
//         <div className="shopecategory-sort">
//           <select className='selectoption' value={selectedFilter} onChange={handleFilterChange}>
//             <option value="" disabled hidden>Sort by</option>
//             <option value="above150">Rs. 150 above</option>
//             <option value="below150">Rs. 150 less</option>
//             <option value="above100">Rs. 100 above</option>
//             <option value="below100">Rs. 100 less</option>
//             <option value="between100and200">Between Rs. 100 and Rs. 200</option>
//             <option value="Clear">Clear Filter</option>
//           </select>
//         </div>
//       </div>
//       <div className="shopcategory-product">
//         {filteredData.map((item, i) => (
//           <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
//         ))}
//       </div>
//       <div className="shopcategory-loadmore">
//         Explore More
//       </div>
//     </div>
//   );
// }

// export default ShopCategory;




// import React, { useContext, useState } from 'react';
// import './Css/ShopCategory.css';
// import { ShopContext } from '../Context/ShopContext';
// // import Item from '../Components/Item';
// import { useParams } from 'react-router-dom';
// import Item from '../Componets/Item/Item';

// function ShopCategory(props) {
//   const { all_data } = useContext(ShopContext);
//   const { c } = useParams();
//   const [selectedFilter, setSelectedFilter] = useState('');
//   const [showAllItems, setShowAllItems] = useState(false);

//   const handleFilterChange = (e) => {
//     setSelectedFilter(e.target.value);
//   };

//   const handleToggleItems = () => {
//     setShowAllItems(!showAllItems);
//   };

//   const filteredData = all_data.filter((item) => {
//     if (props.category === item.category) {
//       switch (selectedFilter) {
//         case 'above150':
//           return item.new_price > 150;
//         case 'below150':
//           return item.new_price < 150;
//         case 'above100':
//           return item.new_price > 100;
//         case 'below100':
//           return item.new_price < 100;
//         case 'between100and200':
//           return item.new_price >= 100 && item.new_price <= 200;
//         case 'Clear':
//           return true; // Placeholder
//         default:
//           return true; // Show all items if no filter is applied
//       }
//     }
//     return false;
//   });

//   const itemsToShow = showAllItems ? filteredData : filteredData.slice(0, 10); // Show only 10 items initially

//   return (
//     <div className='shop-category'>
//       <img className='shopcategory-banner' src={props.banner} alt="categorybanner" />
//       <div className="shopecategory-indexSort">
//         <p>
//           <span>Showing {itemsToShow.length}</span> out of {filteredData.length} products
//         </p>
//         <div className="shopecategory-sort">
//           <select className='selectoption' value={selectedFilter} onChange={handleFilterChange}>
//             <option value="" disabled hidden>Sort by</option>
//             <option value="above150">Rs. 150 above</option>
//             <option value="below150">Rs. 150 less</option>
//             <option value="above100">Rs. 100 above</option>
//             <option value="below100">Rs. 100 less</option>
//             <option value="between100and200">Between Rs. 100 and Rs. 200</option>
//             <option value="Clear">Clear Filter</option>
//           </select>
//         </div>
//       </div>
//       <div className="shopcategory-product">
//         {itemsToShow.map((item, i) => (
//           <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
//         ))}
//       </div>
//       <div className="shopcategory-loadmore" onClick={handleToggleItems}>
//         {showAllItems ? 'Less More' : 'Explore More'}
//       </div>
//     </div>
//   );
// }

// export default ShopCategory;




// import React, { useContext, useState } from 'react';
// import './Css/ShopCategory.css';
// import { ShopContext } from '../Context/ShopContext';
// // import Item from '../Components/Item/Item';
// import Item from '../Componets/Item/Item'
// import { useParams } from 'react-router-dom';

// function ShopCategory(props) {
//   const { all_data } = useContext(ShopContext);
//   const { c } = useParams();
//   const [selectedFilter, setSelectedFilter] = useState('');
//   const [itemsToShowCount, setItemsToShowCount] = useState(8); // Start with showing 8 items

//   const handleFilterChange = (e) => {
//     setSelectedFilter(e.target.value);
//     setItemsToShowCount(8); // Reset to 8 items when filter changes
//   };

//   const handleToggleItems = (e) => {
//     e.preventDefault(); // Prevent default action
//     setItemsToShowCount(prevCount => prevCount + 8); // Increase count by 8 on each click
//   };

//   const filteredData = all_data.filter((item) => {
//     if (props.category === item.category) {
//       switch (selectedFilter) {
//         case 'above150':
//           return item.new_price > 150;
//         case 'below150':
//           return item.new_price < 150;
//         case 'above100':
//           return item.new_price > 100;
//         case 'below100':
//           return item.new_price < 100;
//         case 'between100and200':
//           return item.new_price >= 100 && item.new_price <= 200;
//         case 'Clear':
//           return true; // Placeholder
//         default:
//           return true; // Show all items if no filter is applied
//       }
//     }
//     return false;
//   });

//   const itemsToShow = filteredData.slice(0, itemsToShowCount);

//   return (
//     <div className='shop-category'>
//       <img className='shopcategory-banner' src={props.banner} alt="categorybanner" />
//       <div className="shopecategory-indexSort">
//         <p>
//           <span>Showing {itemsToShow.length}</span> out of {filteredData.length} products
//         </p>
//         <div className="shopecategory-sort">
//           <select className='selectoption' value={selectedFilter} onChange={handleFilterChange}>
//             <option value="" disabled hidden>Sort by</option>
//             <option value="above150">Rs. 150 above</option>
//             <option value="below150">Rs. 150 less</option>
//             <option value="above100">Rs. 100 above</option>
//             <option value="below100">Rs. 100 less</option>
//             <option value="between100and200">Between Rs. 100 and Rs. 200</option>
//             <option value="Clear">Clear Filter</option>
//           </select>
//         </div>
//       </div>
//       <div className="shopcategory-product">
//         {itemsToShow.map((item, i) => (
//           <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
//         ))}
//       </div>
//       <div className="shopcategory-loadmore" onClick={handleToggleItems}>
//         {itemsToShowCount >= filteredData.length ? 'No More Items' : 'Explore More'}
//       </div>
//     </div>
//   );
// }

// export default ShopCategory;


import React, { useContext, useState } from 'react';
import './Css/ShopCategory.css';
import { ShopContext } from '../Context/ShopContext';
// import Item from '../Components/Item/Item';
import Item from '../Componets/Item/Item'
import { useParams } from 'react-router-dom';

function ShopCategory(props) {
  const { all_data } = useContext(ShopContext);
  const { c } = useParams();
  const [selectedFilter, setSelectedFilter] = useState('');
  const [itemsToShowCount, setItemsToShowCount] = useState(8); // Start with showing 8 items
  const [showAll, setShowAll] = useState(false); // Track whether to show all items or not

  const handleFilterChange = (e) => {
    setSelectedFilter(e.target.value);
    setItemsToShowCount(8); // Reset to 8 items when filter changes
    setShowAll(false); // Reset to "Show More" state
  };

  const handleToggleItems = (e) => {
    e.preventDefault(); // Prevent default action

    if (showAll) {
      // If currently showing all items, reset to show only 8 items
      setItemsToShowCount(8);
      setShowAll(false);
    } else {
      // If not showing all items, show more items
      const newCount = Math.min(itemsToShowCount + 8, filteredData.length);
      setItemsToShowCount(newCount);
      if (newCount >= filteredData.length) {
        setShowAll(true); // Set to show all items
      }
    }
  };

  const filteredData = all_data.filter((item) => {
    if (props.category === item.category) {
      switch (selectedFilter) {
        case 'above150':
          return item.new_price > 150;
        case 'below150':
          return item.new_price < 150;
        case 'above100':
          return item.new_price > 100;
        case 'below100':
          return item.new_price < 100;
        case 'between100and200':
          return item.new_price >= 100 && item.new_price <= 200;
        case 'Clear':
          return true; // Placeholder
        default:
          return true; // Show all items if no filter is applied
      }
    }
    return false;
  });

  const itemsToShow = filteredData.slice(0, itemsToShowCount);

  return (
    <div className='shop-category'>
      <img className='shopcategory-banner' src={props.banner} alt="categorybanner" />
      <div className="shopecategory-indexSort">
        <p>
          <span>Showing {itemsToShow.length}</span> out of {filteredData.length} products
        </p>
        <div className="shopecategory-sort">
          <select className='selectoption' value={selectedFilter} onChange={handleFilterChange}>
            <option value="" disabled hidden>Sort by</option>
            <option value="above150">Rs. 150 above</option>
            <option value="below150">Rs. 150 less</option>
            <option value="above100">Rs. 100 above</option>
            <option value="below100">Rs. 100 less</option>
            <option value="between100and200">Between Rs. 100 and Rs. 200</option>
            <option value="Clear">Clear Filter</option>
          </select>
        </div>
      </div>
      <div className="shopcategory-product">
        {itemsToShow.map((item, i) => (
          <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
        ))}
      </div>
      <div className="shopcategory-loadmore" onClick={handleToggleItems}>
        {showAll ? 'Less Item' : 'Explore More'}
      </div>
    </div>
  );
}

export default ShopCategory;
