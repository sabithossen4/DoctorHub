import React from 'react';
import DoctorImg from '../../assets/banner-img-1.png';
import DoctorImg2 from '../../assets/bb-1.jpg'

const Banner = () => {
  return (
    <div className='bg-[#ffffff] rounded-4xl'>
      <div className='w-10/12 m-auto text-center py-16 '>
      <h1 className='font-extrabold text-5xl pb-4'>Dependable Care, Backed by Trusted <br />Professionals.</h1>
      <p className='font-medium mb-6'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br /> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
      <form className='flex justify-center mb-6'>
        <input type="text" name="text" id="" placeholder='Search any doctor...' className='bg-amber-100 p-2 mr-2 rounded-full w-[600px]'  />
        <button className='btn btn-primary rounded-full '>Search Now</button>
      </form>
      <div className='flex gap-6'>
        <img className='w-full m-auto rounded-lg shadow-2xl' src={DoctorImg} alt="Doctor" />
        <img className='w-full max-h-[371px] m-auto rounded-lg shadow-2xl' src={DoctorImg2} alt="Doctor" />
      </div>
      </div>
    </div>
  );
};

export default Banner;