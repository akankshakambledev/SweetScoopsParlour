import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaGoogle,
  FaMapMarkerAlt,
} from "react-icons/fa";
import "./StoreLocator.css";

const stores = [
  {
    id: 1,
    image:
      "https://t3.ftcdn.net/jpg/05/33/20/50/360_F_533205052_HWh6a98A220dHEjNjoWAtLqrKTK0ZiJR.jpg",
    title: "Balewadi, Pune",
    badge: "1st Outlet",
  },
  {
    id: 2,
    image:
      "https://antdisplay.com/media/magefan_blog/ice_cream_shop_2__12.png",
    title: "FC Road, Pune",
    badge: "2nd Outlet",
  },
  {
    id: 3,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxDQuI486R8eGW-EoxoukX17PDTtQI4BjePWE3E9ljEpZPnDtLUY04dX4&s=10",
    title: "Wakad, Pune",
    badge: "3rd Outlet",
  },
  {
  id: 3,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAmHGWZfMKZ9hLeMFMnrRXl29LH6Stfx_DV7XtUD3wbNE-uvOolqqD6sFN&s=10",
    title: "Hinjewadi, Pune",
    badge: "4rd Outlet",
    },
    {
  id: 3,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ8UoHyS1BOiSriOhHTflhEmdHbm6v3e96jDUAV6BnBUgmEZye0zTEjv5r&s=10",
    title: "Sangvi, Pune",
    badge: "5rd Outlet",
    },
];

const StoreLocator = () => {
  return (
    <section className="store-section">
      {/* Social Icons */}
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
        <div className="text-center mb-5">
          <h2 className="store-heading heading-wrapper">
            Ice Cream
            <span> Stores </span>
            Parlor
          </h2>
        </div>

        <div className="row justify-content-center g-5">
          {stores.map((store) => (
            <div
              key={store.id}
              className="col-lg-4 col-md-6 d-flex justify-content-center"
            >
              <div
                className={`store-card ${
                  store.active ? "store-card-active" : ""
                }`}
              >
                <div className="image-wrapper">
                  <img src={store.image} alt={store.title} />

                  <div className="outlet-badge">
                    {store.badge}
                  </div>
                </div>

                <div className="store-content">
                  <h3>{store.title}</h3>

                  <a href="/" className="read-more">
                    Read More
                  </a>

                  
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StoreLocator;