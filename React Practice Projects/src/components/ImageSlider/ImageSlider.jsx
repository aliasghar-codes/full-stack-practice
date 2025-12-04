import React, { useEffect, useState } from 'react'
import "./ImageSlider.css"
import { HiArrowRightCircle, HiArrowLeftCircle } from "react-icons/hi2";

const ImageSlider = () => {

    const [ images, setImages ] = useState([]);
    const [ currentImage, setCurrentImage ] = useState(0);
    const [ error, setError ] = useState("");
    const [ loading, setLoading ] = useState(false);
    const [ page, setPage ] = useState(1);
    const [ limit, setLimit ] = useState(5);

    useEffect(() => {
        ( async function(){
            const response = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=${limit}`);
            const data = await response.json();
            console.log(data) 
        })()
    }, [])

    if( loading ) { return ( <main><div className='loader'></div></main>) }

    if( error ) { return ( <main> <div className='error-div'>Error Occured: {error}</div></main> ) }

    return (

    <main>
        <HiArrowLeftCircle />

        <HiArrowRightCircle />
    </main>

    )
}

export default ImageSlider