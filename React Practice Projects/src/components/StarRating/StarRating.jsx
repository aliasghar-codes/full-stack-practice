import React, { useState } from 'react'
import { FaStar } from "react-icons/fa6"
import "./StarRating.css"

export default function StarRating({ noOfStars = 5}) {

    const [ rating, setRating ] = useState(0);
    const [ hover, setHover ] = useState(0);
    
    const handleClick = value => {
        setRating(value)
    }

    const handleMouseEnter = value => {
        setHover(value)
    }
    
    const handleMouseLeave = () => {
        setHover(rating)
    }

    return (
        <div className='star-container'>
            {
                [...Array(noOfStars)].map( (_, index) => {
                    index = index + 1

                    return (
                        <FaStar
                        key={index}
                        className={index <= (hover || rating) ? 'active' : "inactive"}
                        onClick={() => handleClick(index)}
                        onMouseEnter={() => handleMouseEnter(index)}
                        onMouseLeave={handleMouseLeave}
                        />
                    )
                })
            }
        </div>
    )
}
