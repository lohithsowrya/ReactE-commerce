import './product.css';
import { useEffect, useState } from 'react';
import Productcarousel from '../../components/productCarousel/productCarousel';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
function Product(){
    const navigate = useNavigate();

const handleAddToCart = () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push(product); // only clicked product

  localStorage.setItem("cart", JSON.stringify(cart));

  navigate("/mycart");
};


const[product,setProduct]=useState({})
const{id}=useParams();
console.log("Line 10:",id);
    useEffect(()=>{
         async function ProductDetails(){
            if(id){
                 let product=await axios.get('https://dummyjson.com/products/'+id)
           console.log("Product Data:",product.data)
           setProduct(product.data)

            }
          
        }
        ProductDetails()
    },[])
    return(
      <>
      
      <div className='ProductPage d-flex' >
        <div className='productImagesDiv halfDiv d-flex justify-content-center align-items-center'>
         <Productcarousel images={product.images}/>
        </div>
        <div className='productInfoDiv halfDiv d-flex align-items-start'>
        <div className='border-danger d-flex flex-colomn row gap-3 p-4'>
           <h1>{product.title}</h1>
           <h3>Price:${product.price}</h3>
           <h5>Category:{product.category}</h5>
           <p>{product.description}</p>
           <button className="btn btn-primary btn-lg w-25"
             onClick={handleAddToCart}>Add to Cart</button>

        </div>
      
        </div>
        

      </div>
      
      
      </>
    )
     
    
}
export default Product;