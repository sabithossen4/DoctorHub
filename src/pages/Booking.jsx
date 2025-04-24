import React from 'react';


const Booking = ({singleBook,handleDelete}) => {  

  const {name,education,fee, speciality,id} = singleBook;  
  
  return (
    <div>

      <div className='w-15/16 m-auto'>

<div className='text-center bg-white p-10 rounded-4xl mt-10'>
  <div className='flex justify-between items-center mb-10'>
    <div className='text-left '>
      <h2 className='font-bold text-xl'>{name}</h2>
      <h2 className='text-[18px] py-2'>{education}-{speciality}</h2>
    </div>
    <div> <p className='text-[18px]'>Appointment Fee : {fee} Taka + Vat</p></div>
  </div>
  
  <button onClick={() => handleDelete(id)} className='btn rounded-4xl border border-red-500 text-red-500'>
    Cancel Appointment</button>

</div>

</div>

    </div>
  );
};

export default Booking;