import React from 'react';
import logoImg from '../../assets/logo.png'
import { NavLink } from 'react-router';


const Navbar = () => {
  return (
    <div>
      <div className="navbar shadow-sm pl-[10%] pr-[10%] py-4">
  <div className="navbar-start">
    <div className="dropdown"> 
    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
      <li><NavLink className={ ({ isActive }) => isActive ? 'text-indigo-500 underline' : ''
      }  to='/'> Home </NavLink></li>
      <li><NavLink className={ ({ isActive }) => isActive ? 'text-indigo-500 underline' : ''
      }  to='/mybooking'> My-Bookings </NavLink></li>
      <li><NavLink className={ ({ isActive }) => isActive ? 'text-indigo-500 underline' : ''
      }  to='/blogs'> Blogs </NavLink></li>
      <li><NavLink className={ ({ isActive }) => isActive ? 'text-indigo-500 underline' : ''
      }  to='/contactus'> Contact Us </NavLink></li>
      </ul>
    </div>
    <img src={logoImg} 
      className='w-10'
    alt="logo" />
    <a className="btn btn-ghost text-xl">Doctor Talk</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
    <li><NavLink className={ ({ isActive }) => isActive ? 'text-indigo-500 underline' : ''
      }  to='/'> Home </NavLink></li>
      <li><NavLink className={ ({ isActive }) => isActive ? 'text-indigo-500 underline' : ''
      }  to='/mybooking'> My-Bookings </NavLink></li>
      <li><NavLink className={ ({ isActive }) => isActive ? 'text-indigo-500 underline' : ''
      }  to='/blogs'> Blogs </NavLink></li>
      <li><NavLink className={ ({ isActive }) => isActive ? 'text-indigo-500 underline' : ''
      }  to='/contactus'> Contact Us </NavLink></li>
    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn btn-primary rounded-full">Emergency</a>    
  </div>
</div>
    </div>
  );
};

export default Navbar;
