import React from 'react';
import { useLoaderData } from 'react-router';
import { RiMailAddFill } from "react-icons/ri";

const Blogs = () => {
  const data =useLoaderData();  
  return (
    <div>
      
      {
        data.map((blog) => <div key={blog.id} className='w-15/16 m-auto'>    <div className='bg-white my-10 p-4 rounded-4xl'>
          
          <h1 className='font-bold text-2xl py-5'>{blog.question}</h1>
          <div className='border border-dashed border-gray-400'></div>
          <h1 className='text-green-700 font-bold text-xl py-2'>Answer : </h1>
        <h1 className='text-xl'>{blog.answer}</h1>
        <div className='border border-dashed border-gray-400 my-5'></div>
        <div className='flex items-center text-xl gap-6'>
          <span><RiMailAddFill /></span>
          <h1>Added at {blog.addtime}</h1>
          </div>

          </div>  </div>)
      }
    </div>
  );
};

export default Blogs;