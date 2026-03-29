import React from 'react'
import LargestBroker from '../../../assets/image/largestBroker.png';
import pressLogo from '../../../assets/image/pressLogos.png';

const Award = () => {
    return (
        <div className="cantainer mt-5">
            <div className="row">
                <div className="col-6 p-5">
                    <img src={LargestBroker} alt="Largest Broker" />

                </div>
                <div className="col-6 p-5 mt-5">
                    <h3>Largest stock brocker in india</h3>
                    <p className='mb-5'>2+ milllion Zerodha client contribute to over 15% of all retail oder volumes in india daily by trading and investing in :</p>
                    <div className="row">
                        <div className="col-6">
                            <ul>
                                <li>Futures and options</li>

                                <li>Commodity derivatives</li>

                                <li>currecny derivatives</li>

                            </ul>
                        </div>
                        <div className="col-6">
                            <ul>

                                <li>Stock & IPOs</li>

                                <li>Direct mutual funds</li>

                                <li>Bonds and derivatives</li>
                            </ul>

                        </div>
                    </div>
                    <img src={pressLogo} style={{ width: "90%" }} />
                </div>
            </div>
        </div>
    )
}

export default Award
