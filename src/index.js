import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Home from './landing-page/home';
import { BrowserRouter, Route, Routes } from "react-router-dom"
import SignUp from "./landing-page/signup"
import Pricing from "./landing-page/pricing/index"
import Product from "./landing-page/products/index"
import Support from "./landing-page/support/index"
import About from "./landing-page/about/index"
import Notfound from './landing-page/notfound';
import Navbar from './landing-page/Navbar';
import Footer from './landing-page/Footer';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(

  <BrowserRouter>
    <Navbar />
    <Routes>

      <Route path='/' element={<Home />} />
      <Route path='/signup' element={<SignUp />} />
      <Route path='/pricing' element={<Pricing />} />
      <Route path='/support' element={<Support />} />
      <Route path='/about' element={<About />} />
      <Route path='/product' element={<Product />} />
      <Route path='/*' element={<Notfound />} />
    </Routes>
    <Footer />
  </BrowserRouter>

);

