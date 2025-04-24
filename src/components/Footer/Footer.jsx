import React from 'react';
import { Link, NavLink } from 'react-router';
import logoImg from '../../assets/logo.png'
import { FaFacebook, FaInstagramSquare, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";


const Footer = () => {
  return (
    <div>
      <footer className="footer footer-horizontal footer-center bg-amber-100 text-base-content rounded p-10">
        <div className='flex'>
          <img src={logoImg} 
                className='w-10'
              alt="logo" />
              <a className="btn btn-ghost text-xl">Doctor Talk</a>
        </div>
      <div className="navbar-center flex">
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
  
    <div className="grid grid-flow-col gap-4">
      <Link  target='blank' to="https://www.facebook.com/sabit.hossen.945735/"><FaFacebook size={30} /></Link>
      <Link target='blank' to="https://www.youtube.com/@Fmakazad2285"><FaYoutube size={30} /></Link>
      <Link target='blank' to="https://www.instagram.com/"><FaInstagramSquare size={25} /></Link>
      <Link target='blank' to="https://www.linkedin.com/"><FaLinkedin size={30} /></Link>
      <Link target='blank' to="https://twitter-cl.vercel.app"><FaTwitter size={30} /></Link>
    </div>
  
  
</footer>
    </div>
  );
};

export default Footer;