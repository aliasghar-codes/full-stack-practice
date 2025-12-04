import React from 'react'
import { Link } from "react-router-dom"
import "./Projects.css"

const Projects = () => {
    
    return (
        <ul className='projects-container container'>
            <li>
                <Link className="projects-link-styles" to="/project/accordian">
                Accordian
                </Link>
            </li>
            <li>
                <Link className="projects-link-styles" to="/project/password-generator">
                Password Generator
                </Link>
            </li>
            <li>
                <Link className="projects-link-styles" to="/project/star-rating">
                Star Rating
                </Link>
            </li>
            <li>
                <Link className="projects-link-styles" to="/project/random-color-generator">
                Random Color Generator
                </Link>
            </li>
            <li>
                <Link className="projects-link-styles" to="/project/image-container">
                Image Container
                </Link>
            </li>
            <li>
                <Link className="projects-link-styles" to="/project/image-slider">
                Image Slider
                </Link>
            </li>
        </ul>
    )
}

export default Projects