import React from "react";


function Hero() {
    return (
        <section className="container-fluid" id="supportHero">
            <div className="p-5" id="supportWrapper">
                <h4>Support Portal</h4>
                <button style={{ border: "none", borderRadius: "20px" }} ><a href="/#" style={{ color: "black" }}>Track Tickets</a></button>
            </div>

            <div className="row" id="supportcol">
                <div className="col-md-6">
                    <h1 className="fs-3">
                        Search for an answer or browse help topics to create a ticket
                    </h1>
                    <input
                        placeholder="E.g. How do I activate F&O?"
                        aria-label="Search help topics"
                        type="text"
                    />
                    <div className="link-group">
                        <a href="#">Track account opening</a>
                        <a href="#">Track segment activation</a>
                        <a href="#">Intraday margins</a>
                        <a href="#">Kite user manual</a>
                    </div>
                </div>

                <div className="col-md-6 p-3">
                    <h1 className="fs-3">Featured</h1>
                    <ol>
                        <li>
                            <a href="#">Current Takeovers and Delisting - January 2024</a>
                        </li>
                        <li>
                            <a href="#">Latest Intraday leverages - MIS & CO</a>
                        </li>
                    </ol>
                </div>
            </div>
        </section>
    );
}

export default Hero;
