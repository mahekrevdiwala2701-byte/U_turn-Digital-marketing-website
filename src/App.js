import './App.css';
import { Route, Routes } from 'react-router-dom';
import Home from './Components/Pages/Home/Home';
import AboutUs from './Components/Pages/About_us/About_us';
import DigitalMarketing from './Components/Pages/Digital_marketing/Digital_marketing';
import GoogleAds from './Components/Pages/Google_Ads/Google_Ads';
import Branding from './Components/Pages/Branding/Branding';
import FB from './Components/Pages/FB/FB';
import SEO from './Components/Pages/SEO/SEO';
import Management from './Components/Pages/Management/Management';
import Testimonials from './Components/Pages/Testimonials/Testimonials';
import Contact from './Components/Pages/Contact/Contact';
import FreeCon from './Components/Pages/Free_Cons/Free_Con';
import Privacy from './Components/Pages/Privacy/Privacy'
import TermsCon from './Components/Pages/Terms_Con/Terms_Con'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/About_us' element={<AboutUs />} />
        <Route path='/Digital_marketing' element={<DigitalMarketing />} />
        <Route path='/Google_Ads' element={<GoogleAds />} />
        <Route path='/Branding' element={<Branding />} />
        <Route path='/FB' element={<FB />} />
        <Route path='/SEO' element={<SEO />} />
        <Route path='/Management' element={<Management />} />
        <Route path='/Testimonials' element={<Testimonials />} />
        <Route path='/Contact' element={<Contact />} />
        <Route path='/Free_Con' element={<FreeCon />} />
        <Route path='/Privacy' element={<Privacy/>}/>
        <Route path='/Terms_Con' element={<TermsCon />} />
      </Routes> 
    </>
  );
}

export default App;
