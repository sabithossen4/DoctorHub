import React from 'react';
import { Link } from 'react-router';





const Appointment = () => {
  return (
    <div className='text-center py-16'>
      <h1 className='font-bold text-4xl py-4'>You Have not Booked any appointment yet</h1>
      <h4>Our platform connects you with verifed, experience doctors across various specialties - all at your convenience.</h4>
      <Link to='/'>
      <button  className='btn btn-primary rounded-4xl my-8'>Book an Appointment</button> 
      </Link>

        

    </div>
  );
};

export default Appointment;