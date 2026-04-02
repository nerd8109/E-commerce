import React, { useState } from 'react'
import Navbar from './Components/Navbar.jsx'
import Category from './Components/Category.jsx'
import Product from './Components/Product.jsx'
import Cart from './Components/Cart.jsx'

const App = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  return (
    <div>
      {/* Pass a function to toggle the cart from your Navbar */}
      <Navbar onOpenCart={() => setIsCartOpen(true)} />
      {/* Temporary button to test opening the cart if the Navbar isn't hooked up yet */}
      <button onClick={() => setIsCartOpen(true)} style={{position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000, padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', borderRadius: '50px', cursor: 'pointer', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'}}>🛒 Open Cart</button>
      
      <Category />
      <Product addToCart={addToCart} />
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} cartItems={cartItems} setCartItems={setCartItems} />
    </div>
  )
}

export default App
