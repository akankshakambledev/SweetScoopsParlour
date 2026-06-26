import React from 'react'
import Card  from './Card'
import { Link } from 'react-router-dom'
import './Product.css'
import {
  FaInstagram,
  FaFacebookF,
  FaGoogle,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Products = ({products}) => {
    return (
        <>
             <div className="text-center mb-5">
          <h2 className="store-heading heading-wrapper">
            Find Your Perfect
            <span> Flavour's </span>
            Scoop
          </h2>
        </div>
        <div className="social-bar">
                <a href="/">
                  <FaInstagram />
                </a>
                <a href="/">
                  <FaFacebookF />
                </a>
                <a href="/">
                  <FaGoogle />
                </a>
              </div>
            <div className="container">
                <div className="row">
                    {
                        products.map((p, i) => (
                            <div className="col" key={i}>
                             
                               <Card prod={p} />
                            
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
    )
}

export default Products