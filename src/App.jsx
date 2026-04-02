import Events from "./components/Events"
import FAQ from "./components/FAQ"
import Footer from "./components/Footer"
import Gallery from "./components/Gallery"
import Header from "./components/Header"
import InfoBox from "./components/InfoBox"
import MidSnap from "./components/MidSnap"
import PreshRelease from "./components/PreshRelease"
import Testimonail from "./components/Testimonail"

const App = () => {
  return (
    <>
      <Header/>
      <MidSnap/>
      <InfoBox />
      <InfoBox className="border-t-2"/>
      <InfoBox className="border-t-2"/>
      <Gallery/>
      <Events/>
      <FAQ/>
      {/* <MiddleImg/> */}
      <Testimonail/>
      <PreshRelease/>
      <Footer/>
    </>
  )
}

export default App