import React, { useState } from 'react';
import './Navbar.css';
import Login from '../Login/Login';
import t1 from '../../assets/t1.avif';
import t2 from '../../assets/t2.avif';
import t3 from '../../assets/t3.avif';
import t4 from '../../assets/t4.avif';
import t5 from '../../assets/t5.avif';
import t6 from '../../assets/t6.avif';
import tt1 from '../../assets/tt1.avif';
import tt2 from '../../assets/tt2.avif';
import tt3 from '../../assets/tt3.avif';
import tt4 from '../../assets/tt4.avif';
import ttt1 from '../../assets/ttt1.avif';
import ttt2 from '../../assets/ttt2.avif';
import ttt3 from '../../assets/ttt3.avif';
import ttt4 from '../../assets/ttt4.avif';
import ttt5 from '../../assets/ttt5.avif';
import tttt1 from '../../assets/tttt1.avif';
import tttt2 from '../../assets/tttt2.avif';
import tttt3 from '../../assets/tttt3.avif';
import tttt4 from '../../assets/tttt4.avif';

const Navbar = () => {
  const [vehiclesDropdown, setVehiclesDropdown] = useState(false);
  const [energyDropdown, setEnergyDropdown] = useState(false);
  const [chargingDropdown, setChargingDropdown] = useState(false);
  const [discoverDropdown, setDiscoverDropdown] = useState(false);
  const [shopDropdown, setShopDropdown] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegionSelector, setShowRegionSelector] = useState(false);

  const vehicles = [
    { name: 'Model S', img: t1, links: ['Learn', 'Order'] },
    { name: 'Model 3', img: t2, links: ['Learn', 'Order'] },
    { name: 'Model Y', img: t3, links: ['Learn', 'Order'] },
    { name: 'Model X', img: t4, links: ['Learn', 'Order'] },
    { name: 'Cybertruck', img: t5, links: ['Learn', 'Order'] },
    { name: 'Inventory', img: t6, links: ['New', 'Pre-Owned'] }
  ];

  const energyProducts = [
    { name: 'Solar Panels', img: tt1, links: ['Learn', 'Order'] },
    { name: 'Solar Roof', img: tt2, links: ['Learn', 'Order'] },
    { name: 'Powerwall', img: tt3, links: ['Learn', 'Order'] },
    { name: 'Megapack', img: tt4, links: ['Learn'] }
  ];

  const chargingProducts = [
    { name: 'Charging', img: ttt1, links: ['Learn'] },
    { name: 'Home Charging', img: ttt2, links: ['Learn', 'Shop'] },
    { name: 'Supercharging', img: ttt3, links: ['Learn', 'Find'] },
    { name: 'Wall Connector for Business', img: ttt4, links: ['Learn', 'Order'] },
    { name: 'Supercharger for Business', img: ttt5, links: ['Learn', 'Order'] }
  ];

  const discoverSections = [
    {
      title: 'Resources',
      links: ['Location Services', 'Find Us', 'Find a Collision Center', 'Find a Certified Installer', 'Video Guides', 'Customer Stories']
    },
    {
      title: 'Company',
      links: ['Demo Drive', 'About', 'Insurance', 'Careers', 'Current Offers', 'Investor Relations']
    },
    {
      title: 'Learn',
      links: ['Learn', 'Video Guides', 'Customer Stories', 'Events', 'Workshops', 'Support']
    }
  ];

  const shopProducts = [
    { name: 'Charging', img: tttt1, links: ['Shop'] },
    { name: 'Vehicle Accessories', img: tttt2, links: ['Shop'] },
    { name: 'Apparel', img: tttt3, links: ['Shop'] },
    { name: 'Lifestyle', img: tttt4, links: ['Shop'] }
  ];

  const regions = {
    'North America': [
      { country: 'United States', languages: ['English'] },
      { country: 'Canada', languages: ['English', 'Français'] },
      { country: 'México', languages: ['Español'] },
      { country: 'Puerto Rico', languages: ['English', 'Español'] }
    ],
    'South America': [
      { country: 'Chile', languages: ['Español'] }
    ],
    'Middle-East': [
      { country: 'ישראל', languages: ['עברית'] },
      { country: 'UAE', languages: ['English', 'العربية'] },
      { country: 'Jordan', languages: ['English'] },
      { country: 'Qatar', languages: ['English', 'العربية'] },
      { country: 'Saudi Arabia', languages: ['English', 'العربية'] }
    ],
    'Asia Pacific': [
      { country: '中国大陆', languages: ['简体中文'] },
      { country: 'Hong Kong', languages: ['繁體中文', 'English'] },
      { country: 'Macau', languages: ['繁體中文', 'English'] },
      { country: '台灣', languages: ['繁體中文'] },
      { country: 'India', languages: ['English'] },
      { country: '日本', languages: ['日本語'] },
      { country: 'Malaysia', languages: ['English'] },
      { country: 'Singapore', languages: ['English'] },
      { country: 'Thailand', languages: ['ภาษาไทย', 'English'] },
      { country: '대한민국', languages: ['한국어'] },
      { country: 'Australia', languages: ['English'] },
      { country: 'New Zealand', languages: ['English'] },
      { country: 'Philippines', languages: ['English'] }
    ],
    'Europe': [
      { country: 'Belgium', languages: ['Nederlands', 'Français'] },
      { country: 'Česká republika', languages: ['Čeština'] },
      { country: 'Danmark', languages: ['Dansk'] },
      { country: 'Deutschland', languages: ['Deutsch'] },
      { country: 'Ελλάδα', languages: ['Ελληνικά'] },
      { country: 'España', languages: ['Español'] },
      { country: 'France', languages: ['Français'] },
      { country: 'Hrvatska', languages: ['Hrvatski'] },
      { country: 'Magyarország', languages: ['Magyar'] },
      { country: 'Ireland', languages: ['English'] },
      { country: 'Ísland', languages: ['Íslenska'] },
      { country: 'Italia', languages: ['Italiano'] },
      { country: 'Lietuva', languages: ['Lietuvių'] },
      { country: 'Luxembourg', languages: ['Français', 'Deutsch'] },
      { country: 'Nederland', languages: ['Nederlands'] },
      { country: 'Norge', languages: ['Norsk'] },
      { country: 'Österreich', languages: ['Deutsch'] },
      { country: 'Polska', languages: ['Polski'] },
      { country: 'Portugal', languages: ['Português'] },
      { country: 'România', languages: ['Română'] },
      { country: 'Slovenija', languages: ['Slovenščina'] },
      { country: 'Switzerland', languages: ['Français', 'Deutsch', 'Italiano'] },
      { country: 'Sverige', languages: ['Svenska'] },
      { country: 'Suomi', languages: ['Suomi'] },
      { country: 'Türkiye', languages: ['Türkçe'] },
      { country: 'United Kingdom', languages: ['English'] },
      { country: 'Other Europe', languages: ['English'] }
    ]
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          {/* Logo */}
          <div className="navbar-logo">
            <svg viewBox="0 0 342 35" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 .1a9.7 9.7 0 0 0 7 7h11l.5.1v27.6h6.8V7.3L26 7h11a9.8 9.8 0 0 0 7-7H0zm238.6 0h-6.8v34.8H263a9.7 9.7 0 0 0 6-6.8h-30.3V0zm-52.3 6.8c3.6-1 6.6-3.8 7.4-6.9l-38.1.1v20.6h31.1v7.2h-24.4a13.6 13.6 0 0 0-8.7 7h39.9v-21h-31.2v-7h24zm116.2 28h6.7v-14h24.6v14h6.7v-21h-38zM85.3 7h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7zm0 13.8h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7zm0 14.1h26a9.6 9.6 0 0 0 7.1-7H78.3a9.6 9.6 0 0 0 7 7zM308.5 7h26a9.6 9.6 0 0 0 7-7h-40a9.6 9.6 0 0 0 7 7z" fill="currentColor"/>
            </svg>
          </div>

          {/* Center Menu */}
          <ul className="navbar-menu">
            <li 
              onMouseEnter={() => setVehiclesDropdown(true)}
              onMouseLeave={() => setVehiclesDropdown(false)}
            >
              <a href="#vehicles">Vehicles</a>
            </li>
            <li 
              onMouseEnter={() => setEnergyDropdown(true)}
              onMouseLeave={() => setEnergyDropdown(false)}
            >
              <a href="#energy">Energy</a>
            </li>
            <li 
              onMouseEnter={() => setChargingDropdown(true)}
              onMouseLeave={() => setChargingDropdown(false)}
            >
              <a href="#charging">Charging</a>
            </li>
            <li 
              onMouseEnter={() => setDiscoverDropdown(true)}
              onMouseLeave={() => setDiscoverDropdown(false)}
            >
              <a href="#discover">Discover</a>
            </li>
            <li 
              onMouseEnter={() => setShopDropdown(true)}
              onMouseLeave={() => setShopDropdown(false)}
            >
              <a href="#shop">Shop</a>
            </li>
          </ul>

          {/* Right Menu */}
          <div className="navbar-right">
            <button className="icon-btn" aria-label="Support">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fill="currentColor"/>
              </svg>
            </button>
            <button className="icon-btn" aria-label="Language" onClick={() => setShowRegionSelector(true)}>
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z" fill="currentColor"/>
              </svg>
            </button>
            <button className="icon-btn" aria-label="Account" onClick={() => setShowLogin(true)}>
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" fill="currentColor"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Vehicles Dropdown */}
        {vehiclesDropdown && (
          <div 
            className="vehicles-dropdown"
            onMouseEnter={() => setVehiclesDropdown(true)}
            onMouseLeave={() => setVehiclesDropdown(false)}
          >
            <div className="vehicles-grid">
              <div className="vehicles-left">
                {vehicles.map((vehicle, index) => (
                  <a 
                    key={index} 
                    className="vehicle-card"
                    href={`#${vehicle.name.toLowerCase().replace(' ', '-')}`}
                  >
                    <img 
                      src={vehicle.img} 
                      alt={vehicle.name}
                    />
                    <h3>{vehicle.name}</h3>
                    <div className="vehicle-links">
                      {vehicle.links.map((link, idx) => (
                        <span key={idx}>{link}</span>
                      ))}
                    </div>
                  </a>
                ))}
              </div>
              <div className="vehicles-right">
                <ul>
                  <li><a href="#current-offers">Current Offers</a></li>
                  <li><a href="#demo-drive">Demo Drive</a></li>
                  <li><a href="#trade-in">Trade-in</a></li>
                  <li><a href="#pre-owned">Pre-Owned</a></li>
                  <li><a href="#features">Features</a></li>
                  <li><a href="#help-me-choose">Help Me Choose</a></li>
                  <li><a href="#compare">Compare</a></li>
                  <li><a href="#workshops">Workshops</a></li>
                  <li><a href="#help-me-charge">Help Me Charge</a></li>
                  <li><a href="#fleet">Fleet</a></li>
                  <li><a href="#semi">Semi</a></li>
                  <li><a href="#roadster">Roadster</a></li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Energy Dropdown */}
        {energyDropdown && (
          <div 
            className="energy-dropdown"
            onMouseEnter={() => setEnergyDropdown(true)}
            onMouseLeave={() => setEnergyDropdown(false)}
          >
            <div className="energy-grid">
              <div className="energy-left">
                {energyProducts.map((product, index) => (
                  <a 
                    key={index} 
                    className="energy-card"
                    href={`#${product.name.toLowerCase().replace(' ', '-')}`}
                  >
                    <img 
                      src={product.img} 
                      alt={product.name}
                    />
                    <h3>{product.name}</h3>
                    <div className="energy-links">
                      {product.links.map((link, idx) => (
                        <span key={idx}>{link}</span>
                      ))}
                    </div>
                  </a>
                ))}
              </div>
              <div className="energy-right">
                <ul>
                  <li><a href="#schedule-consultation">Schedule a Consultation</a></li>
                  <li><a href="#why-solar">Why Solar</a></li>
                  <li><a href="#incentives">Incentives</a></li>
                  <li><a href="#support">Support</a></li>
                  <li><a href="#partner-with-tesla">Partner with Tesla</a></li>
                  <li><a href="#commercial">Commercial</a></li>
                  <li><a href="#utilities">Utilities</a></li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Charging Dropdown */}
        {chargingDropdown && (
          <div 
            className="charging-dropdown"
            onMouseEnter={() => setChargingDropdown(true)}
            onMouseLeave={() => setChargingDropdown(false)}
          >
            <div className="charging-grid">
              <div className="charging-left">
                {chargingProducts.map((product, index) => (
                  <a 
                    key={index} 
                    className="charging-card"
                    href={`#${product.name.toLowerCase().replace(' ', '-')}`}
                  >
                    <img 
                      src={product.img} 
                      alt={product.name}
                    />
                    <h3>{product.name}</h3>
                    <div className="charging-links">
                      {product.links.map((link, idx) => (
                        <span key={idx}>{link}</span>
                      ))}
                    </div>
                  </a>
                ))}
              </div>
              <div className="charging-right">
                <h4>Help Me Charge</h4>
                <ul>
                  <li><a href="#charging-calculator">Charging Calculator</a></li>
                  <li><a href="#charging-with-nacs">Charging With NACS</a></li>
                  <li><a href="#supercharger-voting">Supercharger Voting</a></li>
                  <li><a href="#host-supercharger">Host a Supercharger</a></li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Discover Dropdown */}
        {discoverDropdown && (
          <div 
            className="discover-dropdown"
            onMouseEnter={() => setDiscoverDropdown(true)}
            onMouseLeave={() => setDiscoverDropdown(false)}
          >
            <div className="discover-grid">
              {discoverSections.map((section, index) => (
                <div key={index} className="discover-section">
                  <h3>{section.title}</h3>
                  <ul>
                    {section.links.map((link, idx) => (
                      <li key={idx}>
                        <a href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}>
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Shop Dropdown */}
        {shopDropdown && (
          <div 
            className="shop-dropdown"
            onMouseEnter={() => setShopDropdown(true)}
            onMouseLeave={() => setShopDropdown(false)}
          >
            <div className="shop-grid">
              {shopProducts.map((product, index) => (
                <a 
                  key={index} 
                  className="shop-card"
                  href={`#${product.name.toLowerCase().replace(' ', '-')}`}
                >
                  <img 
                    src={product.img} 
                    alt={product.name}
                  />
                  <h3>{product.name}</h3>
                  <div className="shop-links">
                    {product.links.map((link, idx) => (
                      <span key={idx}>{link}</span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Login Modal */}
      {showLogin && <Login onClose={() => setShowLogin(false)} />}

      {/* Region Selector Modal */}
      {showRegionSelector && (
        <div className="region-selector-overlay" onClick={() => setShowRegionSelector(false)}>
          <div className="region-selector-modal" onClick={(e) => e.stopPropagation()}>
            <button className="region-close-btn" onClick={() => setShowRegionSelector(false)}>×</button>
            
            <div className="region-selector-content">
              {Object.entries(regions).map(([regionName, countries]) => (
                <div key={regionName} className="region-group">
                  <h3 className="region-title">{regionName}</h3>
                  <div className="countries-list">
                    {countries.map((item, index) => (
                      <div key={index} className="country-item">
                        <div className="country-name">{item.country}</div>
                        <div className="country-languages">
                          {item.languages.map((lang, idx) => (
                            <span key={idx} className="language-link">{lang}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;