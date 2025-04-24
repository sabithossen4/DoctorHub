import React, { useEffect, useState } from 'react';
import DoctorCard from '../DoctorCard/DoctorCard';

const DoctorsContainer = ({doctors}) => {
  const [displayDoctors,setDisplayDoctors] = useState([]);
  const [showAll, setshowAll] = useState(false);
  useEffect(()=>{
    if(showAll){
      setDisplayDoctors(doctors)
    } else{
      setDisplayDoctors(doctors.slice(0,6));
    }
  },[doctors,showAll]);
  
  return (
    <div className=' mt-25 mb-30'>
      <h1 className='font-extrabold text-5xl text-center py-4'>Our Best Doctors</h1>
      <p className='text-center px-45 pb-12'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
      <div className='grid grid-cols-3 gap-6 m-auto w-full justify-center'>

      {
        displayDoctors?.map(doctor=> <DoctorCard key={doctor.id} doctor={doctor}></DoctorCard>)
      }
      </div>
      <div className="text-center">
      <button onClick={() => {
        setshowAll(prv => !prv)
        if(showAll) window.scrollTo(0,900)
      }
      } className='btn btn-primary mt-4 rounded-2xl'>{showAll ? 'Show Less': 'View All Doctors'}</button>
      </div>
    </div>
  );
};

export default DoctorsContainer;