import React, { useRef, useState } from "react";
import "./ImageContainer.css";
import { imagesData } from "./data.js";

function ImageSlider() {

  const [imageId, setImageId] = useState("");
  const [ buttonClick, setButtonClick ] = useState(0);

  const slider = useRef();
  
  function handleImageOpen({ target }) {

    setImageId(`${target.id}`);

    const allChildren = Array.from(slider.current.children);
    const images = allChildren.filter( child => child.tagName.toLowerCase() === "img" );
    const image = target.style;

    images.forEach(img => {
      img.style.display = "none";
    })

    image.display = "block";
    image.scale = "10";
    image.zIndex = "1000";
    image.filter = "grayscale(0%)";
  }

  function handleImageClose({ target }) {
    console.log("clicked");
    
    const allChildren = Array.from(slider.current.children);
    const images = allChildren.filter( child => child.tagName.toLowerCase() === "img" );
    const image = target.style;

    image.scale = "1";

    images.forEach(img => {
      img.style.display = "block";
      img.style.zIndex = "1";
      img.style.filter = "grayscale(100%)";
    })

    setImageId(``);
  }

  return (
    <main className="image-container">
      <div ref={slider} className="slider">
        <span>{"<"}</span>
        {
          imagesData.map(image => {
            return <img
              id={image.id}
              onClick={
                imageId == image.id ? handleImageClose : handleImageOpen
              }
              src={image.path}
              key={image.id}
              alt={image.alt} />
          })
        }
        <span>{">"}</span>
      </div>
    </main>
  )
}

export default ImageSlider