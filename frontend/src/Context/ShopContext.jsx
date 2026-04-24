// import React, { createContext, useEffect, useReducer, useState } from "react";
// // import all_product from '../Componets/Assets/all_product'
// import axios from "axios";
// // import promocode from '../Componets/Assets/Promocode'

// export const ShopContext = createContext();

// const getDefaultCart=()=>{
//     let cart={};
//     for (let index = 0; index < 37; index++) {
//        cart[index]=0;
//     }
//     return cart;
// }

// const getDefalultSize=()=>{
//     let itemSize={};
//     for (let index = 0; index < 37; index++) {
//         itemSize[index]=null;   
//     }
// }

// const ShopContextProvider=({ children })=>{
//     const [cartItem,setCartItem]=useState(getDefaultCart())
//     const [size,Setsize]=useState(getDefalultSize())
//     const [all_data,setall_data]=useState([])
//     const [Popular_data,setPopular_data]=useState([])
//     const [new_collections,setnew_collections]=useState([])
//     const [Related_product,setRelated_product]=useState([])
//     const [sign_up_data,setSignup_data]=useState([])
//     const [promocodeData,setPromocodeData]=useState([])

//     // Save cartItem to localStorage whenever it changes

//     useEffect(() => {
//         window.localStorage.setItem('cart', JSON.stringify(cartItem));
//     }, [cartItem]);

//     // DATA FETCH BY AXIOS
//     useEffect(()=>{
//         async function getAllDataFromApi(){
//             try{
//                 const AllData =await axios.get("http://127.0.0.1:8000/api/all_data/")
//                 setall_data(AllData.data)
//                 const PopularData=await axios.get("http://127.0.0.1:8000/api/popular_data/")
//                 setPopular_data(PopularData.data)
//                 const NewCollectionData=await axios.get("http://127.0.0.1:8000/api/new_collections/")
//                 setnew_collections(NewCollectionData.data)
//                 const RelatedProductData=await axios.get("http://127.0.0.1:8000/api/Related_product/")
//                 setRelated_product(RelatedProductData.data)
//                 const SignUPData=await axios.get("http://127.0.0.1:8000/api/signup_data/")
//                 setSignup_data(SignUPData.data)
//                 const PromoCodeData=await axios.get("http://127.0.0.1:8000/api/promocode_data/")
//                 setPromocodeData(PromoCodeData.data)

//             }catch(error){
//                 console.log(error)
//             }
//         }
//         getAllDataFromApi()
//     },[])

//     const addtocart=(itemId)=>{
//         setCartItem((prev)=>({...prev,[itemId]:prev[itemId]+1}))
//         setCartItem((prev) => {
//             window.localStorage.setItem('cart', JSON.stringify(prev));
//             return prev;
//           });
//     }
    
//     const removeFromCart=(itemId)=>{
//         setCartItem((prev)=>({...prev,[itemId]:prev[itemId]-1}))
//     }

//     const itemSize=(size_i,itemId)=>{
//         Setsize({...size,[itemId]:size_i})
//     }

//     const getTotalCartAmount=()=>{
//         let totalAmount=0;
//         for(const item in cartItem){
//             if(cartItem[item]>0){
//                 let itemInfo=all_data.find((product)=>product.id===Number(item))
//                 totalAmount+=itemInfo.new_price* cartItem[item];
//             }
//         }
//         return totalAmount   
//     }

//     // const getTotalCartItems=()=>{
//     //     let totalItem=0;
//     //         for(const item in cartItem){
//     //             if(cartItem[item]>0){
//     //                 totalItem+=cartItem[item]
//     //             }
//     //         }
//     //         return totalItem
           
//     //     }

//     const contextValue = {promocodeData,sign_up_data,all_data,Popular_data,new_collections,cartItem,Related_product,size,addtocart,removeFromCart,itemSize,getTotalCartAmount};

//     return (
//         <ShopContext.Provider value={contextValue}>
//             {children}
//         </ShopContext.Provider>
//         )
    
//     }
// export default ShopContextProvider;

import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const ShopContext = createContext();

const getDefaultCart = () => {
    let cart = JSON.parse(window.localStorage.getItem('cart')) || {};
    for (let index = 0; index < 37; index++) {
       if (!cart[index]) {
           cart[index] = 0;
       }
    }
    return cart;
}

const getDefaultSize = () => {
    let itemSize = JSON.parse(window.localStorage.getItem('size')) || {};
    for (let index = 0; index < 37; index++) {
        if (!itemSize[index]) {
            itemSize[index] = null;
        }
    }
    return itemSize;
}

const ShopContextProvider = ({ children }) => {
    const [cartItem, setCartItem] = useState(getDefaultCart());
    const [size, setSize] = useState(getDefaultSize());
    const [all_data, setAllData] = useState([]);
    const [Popular_data, setPopularData] = useState([]);
    const [new_collections, setNewCollections] = useState([]);
    const [Related_product, setRelatedProduct] = useState([]);
    const [sign_up_data, setSignupData] = useState([]);
    const [promocodeData, setPromocodeData] = useState([]);
    const [cart_data,setCartData]=useState([]);

    useEffect(() => {
        async function getAllDataFromApi() {
            try {
                const AllData = await axios.get("http://127.0.0.1:8000/api/all_data/");
                setAllData(AllData.data);
                const PopularData = await axios.get("http://127.0.0.1:8000/api/popular_data/");
                setPopularData(PopularData.data);
                const NewCollectionData = await axios.get("http://127.0.0.1:8000/api/new_collections/");
                setNewCollections(NewCollectionData.data);
                const RelatedProductData = await axios.get("http://127.0.0.1:8000/api/Related_product/");
                setRelatedProduct(RelatedProductData.data);
                const SignUPData = await axios.get("http://127.0.0.1:8000/api/signup_data/");
                setSignupData(SignUPData.data);
                const PromoCodeData = await axios.get("http://127.0.0.1:8000/api/promocode_data/");
                setPromocodeData(PromoCodeData.data);
                const CartData = await axios.get("http://127.0.0.1:8000/api/cart_data/");
                setCartData(CartData.data);
            } catch (error) {
                console.log(error);
            }
        }
        getAllDataFromApi();
    }, []);
    const addtocart = (itemId) => {
        setCartItem((prev) => {
            const updatedCart = { ...prev, [itemId]: prev[itemId] + 1 };
            window.localStorage.setItem('cart', JSON.stringify(updatedCart));
            return updatedCart;
        });
    }

    const removeFromCart = (itemId) => {
        setCartItem((prev) => {
            const updatedCart = { ...prev, [itemId]: prev[itemId] - 1 };
            window.localStorage.setItem('cart', JSON.stringify(updatedCart));
            return updatedCart;
        });
    }

    const itemSize = (size_i, itemId) => {
        setSize((prev) => {
            const updatedSize = { ...prev, [itemId]: size_i };
            window.localStorage.setItem('size', JSON.stringify(updatedSize));
            return updatedSize;
        });
    }

    // const getTotalCartAmount = () => {
    //     let totalAmount = 0;
    //     for (const item in cartItem) {
    //         if (cartItem[item] > 0) {
    //             let itemInfo = all_data.find((product) => product.id === Number(item));
    //             totalAmount += itemInfo.new_price * cartItem[item];
    //         }
    //     }
    //     return totalAmount;
    // }
    const getTotalCartAmount = () => {
        let totalAmount = 0;
        for (const item in cartItem) {
            if (cartItem[item] > 0) {
                // Attempt to find the item in all_data
                let itemInfo = all_data.find((product) => product.id === Number(item));
    
                // Check if itemInfo is valid
                if (itemInfo) {
                    totalAmount += itemInfo.new_price * cartItem[item];
                } else {
                    console.warn(`Item with id ${item} not found in all_data`);
                }
            }
        }
        return totalAmount;
    }
    

    const getTotalCartItems = () => {
        let totalItem = 0;
        for (const item in cartItem) {
            if (cartItem[item] > 0) {
                totalItem += cartItem[item];
            }
        }
        return totalItem;
    }

    const contextValue = {
        cart_data,promocodeData, sign_up_data, all_data, Popular_data, new_collections,
        cartItem, Related_product, size, addtocart, removeFromCart,
        itemSize, getTotalCartItems, getTotalCartAmount
    };

    return (
        <ShopContext.Provider value={contextValue}>
            {children}
        </ShopContext.Provider>
    )
}

export default ShopContextProvider;
