import React from 'react';
import CountUp from 'react-countup';
import DoctorsImg from '../../assets/success-doctor.png';
import ReviewsImg from '../../assets/success-review.png';
import PatientsImg from '../../assets/success-patients.png';
import StaffsImg from '../../assets/success-staffs.png';


const ProvideCount = () => {
  return (
    <div>
      <div className='text-center my-12'>
          <h1 className='font-bold text-4xl p-4'>We Provide Best Medical Service</h1>
          <p>Our platform connects you with verfied,experienced doctors across various speciaities- all your convenience.</p>
      </div>
      
       <div className='flex flex-wrap justify-around mb-8'>
          <div className='bg-[#ffffff] p-10 text-center rounded-3xl px-20 mb-6'>
            <img className='m-auto' src={DoctorsImg} alt="" />
            <div className='font-bold text-4xl py-4'>
              <CountUp 
                end={186}
                duration={10}/>+
             </div>
             <h4 className=' text-xl'>Total Doctors</h4>
          </div>          
          <div className='bg-[#ffffff] p-10 text-center rounded-3xl px-20 mb-6'>
            <img className='m-auto' src={ReviewsImg} alt="" />
            <div className='font-bold text-4xl py-4'>
              <CountUp 
                end={1946}
                duration={10}/>+
             </div>
             <h4 className=' text-xl'>Total Reviews</h4>
          </div>          
          <div className='bg-[#ffffff] p-10 text-center rounded-3xl px-20 mb-6'>
            <img className='m-auto' src={PatientsImg} alt="" />
            <div className='font-bold text-4xl py-4'>
              <CountUp 
                end={927}
                duration={5}/>+
             </div>
             <h4 className=' text-xl'>Total Patients</h4>
          </div>          
          <div className='bg-[#ffffff] p-10 text-center rounded-3xl px-20 mb-6'>
            <img className='m-auto' src={StaffsImg} alt="" />
            <div className='font-bold text-4xl py-4'>
              <CountUp 
                end={349}
                duration={10}/>+
             </div>
             <h4 className=' text-xl'>Total Staffs</h4>
          </div>          
          
        </div>     
        
       
    </div>
  );
};

export default ProvideCount;