import React from 'react';
import { Link } from 'react-router';

const ContactUs = () => {
  return (
    <div className='text-center mt-40'>
      <img className='w-[350px] m-auto rounded-2xl mb-3' src="/download3.jpeg" alt="" />
      <h1 className='font-extrabold text-4xl text-red-600'>404 - Page Not Found</h1>
      <h4 className='py-2'>Oops! The page you're looking for doesn't exist.</h4>
      <Link to='/'>
      <button className='btn btn-primary rounded-4xl'>Go Back Home</button>
      </Link>
    </div>
  );
};

export default ContactUs;