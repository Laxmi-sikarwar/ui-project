import React from 'react'
import Homeimage from '../../../assets/image/homeHero.png';


const Hero = () => {
    return (
        <div className="container">
            <div className="row text-center">
                <img
                    src={Homeimage}
                    alt="Hero"
                    className='mb-5' />
                <h1 className='mt-5'>Invest in everything</h1>
                <p>Online platform to invest in stocks , derivatives , mutual fund, and more</p>
                <button className='p-1 btn btn-primary fs-5' style={{ width: "20%", margin: "0 auto", border: "none" }}>Signup Now</button>

            </div>
        </div>
    )
}

export default Hero
