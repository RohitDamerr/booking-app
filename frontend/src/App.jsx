//import React from 'react';
//import logo from './logo.svg';
import React, { useEffect } from 'react';
import { BrowserRouter } from 'react-router-dom';
import './App.css';
import AppRouters from './Routes/Index';

import './assets/css/animate.css';
import './assets/css/bootstrap.css';
import './assets/css/custom-animate.css';
import './assets/css/font-awesome.css';
import './assets/css/global.css';
import './assets/css/jquery-ui.css';
import './assets/css/jquery.fancybox.min.css';
import './assets/css/responsive.css';
import './assets/css/simple-line-icons.css';
import './assets/css/style.css';
import './assets/css/swiper.css';
// import * as WOW from 'wowjs';
import 'wowjs/css/libs/animate.css';

function App() {
  useEffect(() => {
    // Initialize WOW.js for scroll animations using dynamic import
    const initWOW = async () => {
      try {
        const WOW = (await import('wowjs')).WOW;
        const wow = new WOW({
          boxClass: 'wow',
          animateClass: 'animated',
          offset: 0,
          mobile: true,
          live: false,
          scrollContainer: null,
          resetAnimation: true,
        });
        wow.init();
        
        // Store wow instance for cleanup
        return wow;
      } catch (error) {
        console.warn('WOW.js could not be loaded:', error);
        return null;
      }
    };

    let wowInstance = null;
    initWOW().then(wow => {
      wowInstance = wow;
    });
    
    // Cleanup function to destroy WOW instance
    return () => {
      if (wowInstance && typeof wowInstance.stop === 'function') {
        wowInstance.stop();
      }
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="App">
        <AppRouters />
      </div>
    </BrowserRouter>
  );
}

export default App;