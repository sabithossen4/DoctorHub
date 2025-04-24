import React from 'react';
import Banner from '../components/Banner/Banner';
import ProvideCount from '../components/provideCount/ProvideCount';
import { useLoaderData } from 'react-router';
import DoctorsContainer from '../components/DoctorsContainer/DoctorsContainer';

const Home = () => {
  const data= useLoaderData(); 

  return (
    <div className='w-15/16 m-auto'>
      <Banner></Banner>
      <DoctorsContainer doctors={data}></DoctorsContainer>
      <ProvideCount></ProvideCount>
    </div>
    
  );
};

export default Home;