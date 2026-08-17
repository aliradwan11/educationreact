import { useState } from "react"
import About from "./components/About/About"
import Campus from "./components/Campus/Campus"
import ContactUs from "./components/ContactUs/ContactUs"
import Footer from "./components/Footer/Footer"
import Hero from "./components/Hero/Hero"
import Navbar from "./components/Navbar/Navbar"
import Programms from "./components/Programms/Programms"
import Testimonials from "./components/Testimonials/Testimonials"
import Title from "./components/title/Title"
import VideoPlayer from "./components/Videoplayer/VideoPlayer"

function App() {

  const [playeState,setPlayState] = useState(false);

  return (
    <div>
      <Navbar />
      <Hero />
      <div className="container">
        <Title subTitle ='Our Program' title ='What We Offer' />
        <Programms />
         <About setPlayState={setPlayState} />
         <Title subTitle ='Gallery' title ='Campus Photos' />
         <Campus />
         <Title subTitle ='TESTIMONIALS' title ='What Students Says' />
         <Testimonials />
         <Title subTitle ='Contact Us' title ='Get in Touch' />
         <ContactUs />
         <Footer />
      </div>
     <VideoPlayer playeState={playeState} setPlayState={setPlayState} />
    </div>
  )
}

export default App