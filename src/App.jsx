import Header from "./Components/Header";
import ProductCard from "./Components/ProductCard";
import { Routes, Route } from "react-router-dom";

// import PoductGrid from "./Components/ProductGrid";

import ValueStrip from "./Components/ValueStrip";
import Category from "./Components/Category";
import {data} from "./Data/db"
import Navbar from "./Components/Navbar";
import {useState} from "react";
const App = () => {
  const [search ,setSearch]=useState("");
  const filteredProducts=data.filter((item)=>
  item.title.toLowerCase().includes(search.toLowerCase())
);
  return (
    <div>
      <Navbar  search={search}
      setSearch={setSearch}/>
      <Category />
      <Header />
      
      
      
      <ProductCard products={filteredProducts}/>
      
      <ValueStrip />
      
    </div>
  )
}

export default App
