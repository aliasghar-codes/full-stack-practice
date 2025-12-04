import React from 'react'
import "./About.css"
import aboutImage1 from "./about-1.jpg"
import aboutImage2 from "./about-2.jpg"

const About = () => {
    return (
        <section className='about-container'>
            <div className="about-top">
                <div className="about-top-left">
                    <h2><span>Welcome</span> to my Biggest project which contains of my small projects that I have made in order to learn React</h2>
                </div>
                <div className="about-top-right">
                    <img src={aboutImage1} alt="" />
                </div>
            </div>
            <div className="about-middle">
                <div className="about-middle-left">
                    <h1>About us</h1>
                </div>
                <div className="about-middle-middle">
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero, commodi! Corrupti quod numquam natus! Tenetur incidunt nulla fuga libero.</p><br />
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Beatae sint eligendi voluptas nisi fugit modi commodi eos dolorem rem perspiciatis, eaque animi sit recusandae aspernatur quam eius? Nemo, quaerat est?Lorem ipsum dolor sit amet consectetur, adipisicing elit. Hic nisi laboriosam minus dolorum, voluptatibus quam, voluptatum blanditiis a quasi, aperiam veniam! Eius accusantium et culpa id hic error dignissimos doloribus. Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat illo aspernatur voluptatibus consectetur exercitationem, nisi iusto laboriosam voluptatem, corrupti velit commodi. Sint, qui laborum? Adipisci ducimus, laudantium eveniet maxime voluptates delectus quas repellendus perferendis ad? Suscipit quaerat non magnam soluta.</p><br />
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rem deleniti odio unde doloremque aperiam non eos, laudantium quia? Recusandae, perferendis. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum, debitis!</p>
                </div>
                <div className="about-middle-right">

                </div>
            </div>
            <div className="about-bottom">
                <div className="about-bottom-left">
                    <img src={aboutImage2} alt="" />
                </div>
                <div className="about-bottom-right">
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsum explicabo perferendis eligendi dicta laboriosam. Inventore, ipsum voluptatem, molestiae voluptates, ex optio ratione vel nostrum dicta eaque laborum quod doloribus consequatur.
                    </p>
                </div>
            </div>
        </section>
    )
}

export default About