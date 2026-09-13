import React from 'react'
import Navbar from '../../Navbar/Navbar'
import Hero from '../../Hero/Hero'
import Cards from '../../Cards/Card'
import Digital_Analysis from '../../Digital_Analysis/Digital_Analysis'
import Counting from '../../Counting/Counting'
import ScrollToTop from '../../ScrollToTop/ScrollToTop'
import Footer from '../../Footer/Footer'
import Icons from '../../icons/icons'
import Custumers from '../../Customers/Custumers'
import Digital_Ana from '../../Digital_Ana/Digital_Ana'

const Home = () => {
  return (  
    <div>
      <Navbar color="white"/>  
      <Hero />
      <Icons />
      <Cards />
      <Digital_Ana />
      {/* <Digital_Analysis /> */}
      <Counting />
      <Custumers />
      <ScrollToTop />
      <Footer />
    </div>
  )
}

export default Home
