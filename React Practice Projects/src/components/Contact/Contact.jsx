import React from 'react'
import "./Contact.css"

const Contact = () => {
    return (
        <section className='contact-container'>
            <form>
                <div>
                    <h2>Contact</h2>
                    <p>Lorem ipsum dolor sit amet.</p>
                </div>
                <input type="text" placeholder="Full Name" />
                <input type="text" placeholder='Email' />
                <textarea type="text" placeholder='Message'>
                </textarea>
            </form>
        </section>
    )
}

export default Contact