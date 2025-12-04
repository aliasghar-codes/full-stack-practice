import React from 'react';
import { Link, NavLink } from "react-router-dom";
import "./Header.css";
import Logo from "./logo.png";

const navbar = () => {

    return (
        <header>
            <Link to="/">
                <img src={Logo} alt="" />
            </Link>
            <nav>
                <ul>
                    <li>
                        <NavLink to="/" className={({ isActive }) => ` ${isActive ? "nav-link-active" : ""} nav-link`}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/about" className={({ isActive }) => `${isActive ? "nav-link-active" : ""} nav-link`}>
                            About
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact" className={({ isActive }) => `${isActive ? "nav-link-active" : ""} nav-link`}>
                            Contact
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/project" className={({ isActive }) => `${isActive ? "nav-link-active" : ""} nav-link`}>
                            Projects
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default navbar