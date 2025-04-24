import React from 'react';
import { MdAddCircleOutline } from "react-icons/md";
import { Link } from 'react-router';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';

const ErrorPage = () => {
  return (
    <div> 
      <Navbar></Navbar>
      <div className='text-center bg-gray-100 m-auto w-15/16 rounded-4xl py-6 pb-10 mt-14 '>
      <h1 className='font-bold text-3xl py-6'>404- No Doctor Found</h1>
      <h4 >No Doctor Found with this registion No-</h4>
      <div className='flex justify-center items-center gap-2 font-bold py-6'>
      <h1 ><MdAddCircleOutline size={20} /></h1>
      <h1>BD-dkljksjsk</h1>
      </div>
      <Link to="/"><button className='btn btn-primary rounded-4xl'>View All Doctors</button></Link>
    </div>
    <div>      
    </div>    
    </div>
  );
};

export default ErrorPage;