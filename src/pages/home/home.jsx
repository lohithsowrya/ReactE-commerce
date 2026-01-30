
import './home.css'
import React from 'react'
import Carousel from '../../components/carousel/carousel';
import Categorycard from '../../components/categorycard';
import axios from 'axios';
import { useEffect,useState } from 'react';
import ProductCard from '../../components/productCard';
function Home(){
   const[storeProducts,setStoreProducts]=useState([])
   useEffect(()=>{
     async function getProducts(){
      let k=await axios.get('https://dummyjson.com/products')
      console.log(k.data.products);
      setStoreProducts(k.data.products)
    }
    getProducts();
   },[])
  return(
   <>
    <Carousel/>
    <div>
        <h1>Categories</h1>
        <div className='d-flex justify-content-start column-gap-3'>
            <Categorycard fileName={'shoes.jpg'} categoryName={'Shoes'}/>
            <Categorycard fileName={'food.webp'} categoryName={'Food'}/>
            <Categorycard fileName={'furnitutre.jpg'} categoryName={'Furniture'}/>
            <Categorycard fileName={'dressesCateg.jpeg'} categoryName={'Clothing'}/>
            <Categorycard fileName={'mobile.webp'} categoryName={'Mobiles'}/>
            <Categorycard fileName={'macbook.png'} categoryName={'Laptops'}/>
            
        </div>
    </div>
    <div>
        <h1>Products</h1>
        <div className='d-flex justify-content-start column-gap-3 row-gap-3 flex-wrap'>
            {storeProducts&&storeProducts.length>1&&storeProducts.map((product)=>{
    return <ProductCard  key={product.id} product={product} />
    })}
</div>

    </div>

      <br/> <br/> <br/>
   </>
  )
}
export default Home;