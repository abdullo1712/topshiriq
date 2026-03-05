import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import Products from "./pages/products/Products";

function App() {
  return (
    <BrowserRouter
    >
     <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/" element={<Home/>} />

        <Route path="/" element={<Home/>} />
        <Route path="/" element={<Home/>} />
        <Route path="/" element={<Home/>} />

        <Route path="/products" element={<Products/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;