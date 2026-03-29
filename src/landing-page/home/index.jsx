import React from 'react'
import Hero from './Hero'
import Award from './Awards'
import Pricing from './Pricing'
import Education from './Education'
import OpenAccount from '../OpenAccount'
import Stats from './Stats'
import Navbar from '../Navbar'
import Footer from '../Footer'

const Home = () => {
    return (
        <div>

            <Hero />
            <Award />
            <Stats />
            <Pricing />
            <Education />
            <OpenAccount />

        </div>
    )
}

export default Home
