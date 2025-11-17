import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar/Navbar';
import Hero from './Components/Hero/Hero';
import Stories from './Components/Stories/Stories';
import Offers from './Components/Offers/Offers';
import DemoDrive from './Components/DemoDrive/DemoDrive';
import EnergyProducts from './Components/EnergyProducts/EnergyProducts';
import Map from './Components/Map/Map';
import Footer from './Components/Footer/Footer';
import Order from './Components/Order/Order';
import Login from './Components/Login/Login';
import SignUp from './Components/SignUp/SignUp';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Routes without Navbar */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          
          {/* Routes with Navbar */}
          <Route path="/*" element={
            <>
              <Navbar />
              <Routes>
                <Route path="/" element={
                  <>
                    <Hero />
                    <Stories />
                    <Offers />
                    <DemoDrive />
                    <EnergyProducts />
                    <Map />
                    <Footer />
                  </>
                } />
                <Route path="/order" element={<Order />} />
              </Routes>
            </>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;