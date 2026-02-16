import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import SupportPage from './landing_page/support/SupportPage';
import HomePage from './landing_page/home/HomePage';
import AboutPage from './landing_page/about/AboutPage';
import PricingPage from './landing_page/pricing/PricingPage';
import ProductsPage from './landing_page/products/ProductsPage';
import SignupPage from './landing_page/signup/SignupPage';



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
      <HomePage />
      {/* <AboutPage/>
      <PricingPage/>
      <ProductsPage/>
      <SignupPage/>
      <SupportPage/> */}
  </React.StrictMode>
);
