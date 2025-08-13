import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import About from './components/About';
import Contact from './components/Contact';
import VisitingCard from './components/VisitingCard';
import Footer from './components/Footer';
import { products } from './data/products';
import { useCart } from './hooks/useCart';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cartItems, addToCart, updateQuantity, removeItem, clearCart, cartItemsCount } = useCart();
  
  return (
    <div className="min-h-screen bg-white">
      <Header 
        cartItemsCount={cartItemsCount}
        onCartClick={() => setIsCartOpen(true)}
      />
      
      <Hero />
      
      <ProductGrid 
        products={products}
        onAddToCart={addToCart}
      />
      
      <About />
      
      <Contact />
      
      <VisitingCard />
      
      <Footer />
      
      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onClearCart={clearCart}
      />
    </div>
  );
}

export default App;