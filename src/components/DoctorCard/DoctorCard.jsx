import React from 'react';
import { Link } from 'react-router';

const DoctorCard = ({doctor}) => {
  // console.log(doctor)
  const {name,image,experience,education,regNumber,id} = doctor;
  return (
    <div>
      <div className="card bg-base-100 shadow-sm rounded-4xl">
  <figure>
    <img
      className='w-[400px] rounded-4xl pt-6'
      src={image}
      alt="Shoes" />
  </figure>
  <div className="card-body">
    <div className='flex justify-between'>
    <button className='btn rounded-4xl text-green-700'>{experience[0]}</button>
    <button className='btn rounded-4xl text-blue-900'>{experience[1]}</button>
    </div>
    <h2 className="font-extrabold text-2xl">{name}</h2>
    <h2 className='font-medium text-xl'>{education}</h2>
    <div className='border border-gray-300 border-dashed my-3'></div>
    <h2 className='text-xl'>® Reg No: {regNumber}</h2>

    <Link className='text-right' to= {`/profiledetails/${id}`}  >
    <button  className='btn text-blue-500 border-blue-200 rounded-2xl text-xl font-bold'>View Details</button>
    </Link>
  </div>
</div>
    </div>
  );
};

export default DoctorCard;