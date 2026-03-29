import React from 'react'
import { FaArrowRightLong } from "react-icons/fa6";
import { MdOutlineCurrencyRupee } from "react-icons/md";

const Pricing = () => {
    return (
        <div className="container mt-5 mb-5">
            <div className="row">
                <div className="col-4">
                    <h1 className="fs-2 mb-2">Unbeatable pricing</h1>
                    <p className='text-muted'>we pioneered the concept of discount broking and price transparency in india. Flat fees and no hidden charges.</p>
                    <a href='' style={{ textDecoration: "none" }}>
                        See Pricing <FaArrowRightLong />
                    </a>
                </div>
                <div className="col-2">
                </div>
                <div className="col-6 ">
                    <div className="row text-center">
                        <div className="col p-2 border">
                            <h1 className='mb-2'><MdOutlineCurrencyRupee />0</h1>
                            <p>Free equity delivery and direct mutual funds</p>
                        </div>
                        <div className="col p-2 border">
                            <h1 className='mb-2'><MdOutlineCurrencyRupee />20</h1>
                            <p>Intraday and F&0</p>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Pricing
