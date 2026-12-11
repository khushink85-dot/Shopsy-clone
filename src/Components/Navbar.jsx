import { FaSearch } from "react-icons/fa";
import { RxAvatar } from "react-icons/rx";
import { AiOutlineShop } from "react-icons/ai";
import {useState} from "react";

import "./Navbar.css";


import { BsCart3 } from "react-icons/bs";

const Navbar = ({search ,setSearch}) => {

    
    
    return (
        
        <div style={{
            display:"flex",
            justifyContent:"space-around",
            alignItems:"center",
            gap:"3px",
            border:"1px solid",
            padding:"10px",
            background:"white"
            
             
        }}>
            <div >
                <h1 style={{color:"rgb(90, 26, 209)"}}>shopsy</h1>
            </div>
            
            <div className="search-box "><button className="search-btn"><FaSearch/></button><input type="text " placeholder="Search for Products, Brands and More..." value={search} onChange={(e)=>
                setSearch(e.target.value)
            } />
             

            </div>
            <div style={{display:"flex",
                gap:"100px"
            }}>
            <div ><RxAvatar />         Login
            </div>
            <div><BsCart3 />     Cart
            </div>
            <div><AiOutlineShop />     Become a Seller
            </div>
            </div>
            <data />
            
        </div>
    )
}

export default Navbar
