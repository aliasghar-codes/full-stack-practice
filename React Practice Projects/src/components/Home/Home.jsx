import React from 'react'
import { Link } from "react-router-dom"
import "./Home.css"
import img from "./img.jpg"

const Home = () => {
    return (
        <div className='home-container container'>
            <div className="home-left">
                <h1>Hi, My name is <span>Ali Asghar</span><br />I am a <span>Mern Stack</span> Developer</h1>
                <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Totam autem necessitatibus voluptas inventore officia! Nostrum sunt Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates, magni? ex officia dicta ullam!</p>
                <Link to="/about">
                <button className='main'>Learn more</button>
                </Link>
            </div>
            <div className="home-right">
                <img src={img} alt="" />
            </div>
        </div>
    )
}

export default Home