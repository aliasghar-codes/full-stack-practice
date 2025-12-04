import React, { useState } from 'react'
import data from "./data.js"
import "./Accordian.css"

const Accordian = () => {

    const [state, setState] = useState(null);
    const [selected, setSelected] = useState([]);
    const [multiSelection, setMultiSelection] = useState(false);

    function handleMultiClick(id) {
        const itemsArray = [...selected];
        const foundId = itemsArray.indexOf(id);
        foundId === -1 ? itemsArray.push(id) : itemsArray.splice(foundId, 1);
        setSelected(itemsArray);
    }

    function handleSingleClick(id) {
        setState(state === id ? null : id);
    }

    function handleClick(){
        setState(null);
        setSelected([]);
        setMultiSelection(!multiSelection);
    }

    return (
        <div className="container">
            <div className="accordian-container">
                <button onClick={() => handleClick()}> 
                    {multiSelection ? "Disable Multi Select" : "Enable Multi Select"}
                </button>
                {
                    data && data.length > 0 ?
                        data.map(dataitem => <div key={dataitem.id} className='accordian-item'>
                            <div className="accordian-top" onClick={() => multiSelection ? handleMultiClick(dataitem.id) : handleSingleClick(dataitem.id)}>
                                <h3>{dataitem.question}</h3>
                                <p>+</p>
                            </div>
                            {
                                state === dataitem.id || selected.includes(dataitem.id) ? <div className="accordian-bottom">
                                    {dataitem.answer}
                                </div> : null
                            }
                        </div>
                        ) :
                        <h2>data not found</h2>
                }
            </div>
        </div>
    )
}

export default Accordian