import React from 'react';
import { Link } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import { FaRegUser } from 'react-icons/fa';
import logo from '../assets/logo.png';
import './Navbar.css'

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <img
            src={logo}
            alt="Logo"
            width="70"
            height="30"
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/offer">
                Today's Offers
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/franchise">
                Franchise
              </Link>
              
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/store-loc">
                Store Location
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/reachus">
                Reach Us
              </Link>
            </li>
            
          </ul>

          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />

            <button
              className="btn btn-outline-success me-4"
              type="submit"
            >
              Search
            </button>
            <Link to="/login" className="nav-link me-2 mt-1">
              <FaRegUser />
            </Link>

            
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;