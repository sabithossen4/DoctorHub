import React from 'react';
import toast from 'react-hot-toast';
import { Link, useLoaderData, useParams } from 'react-router';
import { addToStoredDB } from '../utility/index';

const ProfileDetails = () => {
  const data= useLoaderData();   
  const {id} =useParams(); 
  const profileId = parseInt(id); 
const singleProfile = data.find(profile => profile.id === profileId);
 const {name,image,education,designation,workplace,availability,fee,regNumber} = singleProfile;

 const handelMarkBook= (id) =>{
  addToStoredDB(id);
 }

  return (
    <div className='w-15/16 m-auto'>
     <div className='bg-white text-center rounded-4xl py-10 mb-8'>
     <h1 className='text-4xl font-extrabold p-4'>Doctor’s Profile Details</h1>
     <p className='px-40'>Medisch is the best WordPress theme for health, medical, doctor, healthcare, dentist, physician, pharmacy, and clinic.</p>
     </div>
     <div className='bg-white rounded-4xl'>
     
     </div>



     <div className="bg-white p-12 rounded-4xl">

  <div className="flex gap-10">
    <img
      
      src={image}
      className="max-w-sm rounded-lg shadow-2xl w-[500px]"
    />
    <div>

      <h1 className="text-3xl font-bold py-2">{name}</h1>
      <div className='my-3'>
      <h1 className="">{education}</h1>
      <h1>{designation}</h1>
      </div>
      <h4>Working at</h4>
      <h3 className='font-bold'> {workplace}</h3>
      <h2 className='my-3'>® Reg No: {regNumber}</h2>
      <h1 className='my-2 font-bold'>Availability  : <span className='pl-4'>
        <button className='text-green-800  mr-8 ml-8'>{availability[0]}</button>
      <button className='text-green-800 mr-8'>{availability[1]}</button>
      <button className='text-green-800  mr-8'>{availability[2]}</button>
      </span></h1>
      
      <h1><span className='font-bold'> Consultation Fee : </span> <span>   <span className='font-bold text-red-500'> {fee}  </span>Taka +   incl. Vat</span></h1>      
    </div>
  </div>
</div >

<div className='bg-white my-10 rounded-4xl p-8 text-center'>
<h1 className='text-xl font-extrabold'>Book an Appointment</h1>
<div className='flex justify-between my-6'>
   <h4 className='font-bold text-xl'>Availability</h4>
   <button className='btn text-green-600 rounded-2xl'>Doctor Available Today</button>
</div>
<div className='flex gap-4 my-6'>
<img className='w-4 h-4' src='/circle.png' alt="" />
<h1 className='text-yellow-600 text-[14px]'> Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</h1>
</div>
<Link to='/mybooking'><button onClick={()=>handelMarkBook(id)} className='btn btn-primary rounded-2xl'>Book Appointment Now</button></Link>

 
 
</div>


    </div>
  );
};

export default ProfileDetails;