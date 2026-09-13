import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Home from './Components/Pages/Home/Home';
import About_us from './Components/Pages/About_us/About_us';
import Digital_marketing from './Components/Pages/Digital_marketing/Digital_marketing';
import Google_Ads from './Components/Pages/Google_Ads/Google_Ads';
import Branding from './Components/Pages/Branding/Branding';
import FB from './Components/Pages/FB/FB';
import SEO from './Components/Pages/SEO/SEO';
import Management from './Components/Pages/Management/Management';
import Testimonials from './Components/Pages/Testimonials/Testimonials';
import Contact from './Components/Pages/Contact/Contact';
import Free_Con from './Components/Pages/Free_Cons/Free_Con';
import Privacy from './Components/Pages/Privacy/Privacy'
import Terms_Con from './Components/Pages/Terms_Con/Terms_Con'

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/About_us' element={<About_us />} />
        <Route path='/Digital_marketing' element={<Digital_marketing />} />
        <Route path='/Google_Ads' element={<Google_Ads />} />
        <Route path='/Branding' element={<Branding />} />
        <Route path='/FB' element={<FB />} />
        <Route path='/SEO' element={<SEO />} />
        <Route path='/Management' element={<Management />} />
        <Route path='/Testimonials' element={<Testimonials />} />
        <Route path='/Contact' element={<Contact />} />
        <Route path='/Free_Con' element={<Free_Con />} />
        <Route path='/Privacy' element={<Privacy/>}/>
        <Route path='/Terms_Con' element={<Terms_Con />} />
      </Routes> 
    </>
  );
}

export default App;
