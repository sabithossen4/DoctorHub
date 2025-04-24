import React, { Suspense, useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import {getStoredBook} from '../utility/index.js'
import Booking from './Booking.jsx';
import { removeFavorite } from '../utility/index.js';
import Appointment from './Appointment';
import ReChart from '../components/ReChart/ReChart.jsx';




const MyBooking = () => {

  const [readList, setReadList] = useState([])  
  const data = useLoaderData();       
 

  useEffect(() => {
      const storedBookData = getStoredBook();     
      const ConvertedStoredBooks = storedBookData.map(id => parseInt(id));      
      const myReadList = data.filter(book => ConvertedStoredBooks.includes(book.id));      
      setReadList(myReadList)     
  }, [data]);
  
  const handleDelete = (id) => {
    removeFavorite(id); 
    // console.log(id)
    const storedBookData = getStoredBook();     
      const ConvertedStoredBooks = storedBookData.map(id => parseInt(id));      
      const myReadList = data.filter(book => ConvertedStoredBooks.includes(book.id));      
      setReadList(myReadList)  
  } 
  if (readList.length < 1) {
    return <Appointment></Appointment>
  }
  
  
  return (
    <div>   

      <div>
        <Suspense fallback={<span className='loading loading-spinner loading-lg'> </span>}>
              <ReChart readList={readList}></ReChart>
        </Suspense>
      </div>

      <div className='text-center'>
<h1 className='text-4xl font-extrabold p-4'>My Today AppointmentsBokings</h1>
<p>Our platform connects you with verified, experienced doctors across various specialties- all at your convenience.</p>
</div>   
      {
        readList.map((book)=> <Booking key={book.id}   singleBook={book} handleDelete={handleDelete}></Booking>)
        }
    </div>
  );
};

export default MyBooking;