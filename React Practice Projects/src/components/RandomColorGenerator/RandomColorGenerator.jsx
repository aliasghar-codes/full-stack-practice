import React, { useState } from 'react'
import "./RandomColorGenerator.css"

function RandomColorGenerator() {

  const [ color, setColor ] = useState("#dadada");
  const [ colorType, setColorType ] = useState("Hex");

  const handleHexColor = () => {
    setColorType("HEX");

    let hexColor = "#";
    const option = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "a", "b", "c", "d", "e", "f"];

    for(let i = 0; i < 6; i++){
      const randNo = Math.floor(Math.random() * option.length);
      hexColor += option[randNo];
    }
    
    setColor(hexColor); 
  }

  const handleRgbColor = () => {
    setColorType("RGB");

    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    setColor(`rgb(${r},${g},${b})`);
  }

  return (
    <div style={{backgroundColor: color}} className='color-container'>
      <div className="buttons">
      <button onClick={handleHexColor}>Generate HEX color</button>
      <button onClick={handleRgbColor}>Generate RGB color</button>
      </div>
      <h3>{colorType} Color</h3>
      <h1>{color}</h1>
    </div>
  )
}

export default RandomColorGenerator