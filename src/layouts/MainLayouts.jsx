import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { Outlet, useNavigation } from 'react-router';


const MainLayouts = () => {

const navigation = useNavigation();
const isNavigating = Boolean(navigation.location);

  return (
    <div>     

      <Navbar></Navbar>    
      <div className='min-h-[calc(100vh-338px)]'>
        {isNavigating && <div>  <span className="loading loading-bars loading-xs"></span>
        <span className="loading loading-bars loading-sm"></span>
        <span className="loading loading-bars loading-md"></span>
        <span className="loading loading-bars loading-lg"></span>
        <span className="loading loading-bars loading-xl"></span></div>}
      <Outlet></Outlet>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default MainLayouts;

