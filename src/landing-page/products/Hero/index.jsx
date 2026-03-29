import React from 'react'
import { FaArrowRightLong } from "react-icons/fa6";

const Hero = () => {
    return (
        <div className="container">
            <div className="row text-center">
                <h1 className='mt-5'>Technology</h1>
                <p className='text-muted fs-4'>Sleek,modern and intutive tranding platform</p>
                <p>
                    Check Out Our<a href='' style={{ textDecoration: "none" }}><span></span>Explore our Product<FaArrowRightLong /></a>
                </p>

            </div>
        </div>
    )
}

export default Hero
