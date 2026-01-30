import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/home/home'
import StoreNavbar from './components/navbar/navbar'
import Product from './pages/Products/product'
import {Routes,Route} from 'react-router-dom'
import CartPage from './pages/cartpage/cart'
import Success from './pages/success/success'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{overflow:'hidden'}}>    
      <StoreNavbar/> 
      <Routes>
        <Route path='' element={<Home/>} />
        <Route path='/Product/:id' element={<Product/>} />
        <Route path='/Mycart' element={<CartPage/>} />
        <Route path='/success' element={<Success/>} />
      </Routes>
      {/* <Product/> */}
      {/* <Home/> */}
    </div>
  
    
  )
}

export default App
