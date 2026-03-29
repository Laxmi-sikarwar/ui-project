import React from 'react'
import education from '../../../assets/image/education.png';
import { FaArrowRightLong } from "react-icons/fa6";

const Education = () => {
    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-6 p-5">
                    <img src={education} alt="Largest Broker" />

                </div>
                <div className="col-6 mt-5">
                    <h3 className="mb-3 fs-4 mt-5">Free and open market education</h3>
                    <p>
                        Varsity, the largest online stock market education book in the world
                        covering everything from the basics to advanced trading.
                    </p>
                    <a href="" style={{ textDecoration: "none" }}>
                        Versity <FaArrowRightLong />
                    </a>
                    <p className="mt-5">
                        TradingQ&A, the most active trading and investment community in
                        India for all your market related queries.
                    </p>
                    <a href="" style={{ textDecoration: "none" }}>
                        TradingQ&A <FaArrowRightLong />
                    </a>
                </div>
            </div>
        </div>

    )
}

export default Education
