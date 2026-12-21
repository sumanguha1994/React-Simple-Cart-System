import { Routes, Route } from 'react-router';
import { useState, useEffect } from 'react';

// pages //
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Cart from './components/Cart.jsx';
import Home from './pages/Home.jsx';
import ProductDetails from './pages/ProductDetails.jsx';
import Checkout from './pages/Checkout.jsx';


function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="*" element={<h2 className="page">৪০৪ — পেজ পাওয়া যায়নি</h2>} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;



// প্রশ্ন ১: এটা কী?
//    কখনো বদলায় না          → বাইরের const (COUPONS, categories)
//    হিসাব করা যায়          → derived const (finalTotal, filteredProducts)
//    ঘটনা/বাছাই, হিসাব নয়  → state ↓

// প্রশ্ন ২: (state হলে) কীভাবে বদলাবে?
//    সহজ, ১–২ রকম আপডেট    → useState (search, appliedCode, pickQty)
//    জটিল, অনেক রকম আপডেট  → useReducer (cart: ADD, REMOVE, SET_QTY...)

// প্রশ্ন ৩: কে কে চায়?
//    শুধু একটা component    → সেখানেই রাখো (couponInput, pickQty)
//    বাবা আর কাছের সন্তান   → বাবার কাছে রেখে props দিয়ে পাঠাও
//    দূরের অনেক পেজ         → Context (cart, appliedCode)