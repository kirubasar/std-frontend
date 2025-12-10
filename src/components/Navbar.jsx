import React from 'react'
import { Link, useNavigate } from 'react-router';
import {useAuth} from '../context/AuthContext';

const Navbar = () => {
    const{user, logout}= useAuth();
    const navigate= useNavigate();

    const handleLogout = async()=>{
        await logout();
        navigate('/')
    }
  return (
    <nav className='navbar navbar-expand-lg navbar-dark bg-primary px-3  shadow-sm'>
        <div className='container-fluid'>
            <Link className='navbar-brand' to='/dashboard'>
                Student Portal
            </Link>
                <div className='collapse navbar-collapse'>
                    <ul className='navbar-nav me-auto'>
                        {user && (
                            <>
                                <li className='nav-item'>
                                    <Link className='nav-link' to='/dashboard'>
                                        Dashboard
                                    </Link>
                                </li>   
                                <li className='nav-item'>
                                    <Link className='nav-link' to='/students'>
                                        Students
                                    </Link>
                                </li>
                                <li className='nav-item'>
                                    <Link className='nav-link' to='/attendance'>
                                        Attendance
                                    </Link>
                                </li>
                                <li className='nav-item'>
                                    <Link className='nav-link' to='/homework'>
                                        Homework
                                    </Link>
                                </li>
                                <li className="nav-item">
                                    <Link className="nav-link" to="/attendance/report">
                                        Attendance Report
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                    
                    <div className='d-flex align-item-center'>
                      {user ? (
                        <>
                          <span className='me-3 text-light'>
                            {user.username} <small className='text-muted'>({user.role})</small>
                          </span>
                          <button className='btn btn-light btn-sm' onClick={handleLogout}>
                            Logout
                          </button>
                       </>
                     ) : (
                       <>
                         <Link className='btn btn-outline-light btn-sm me-2' to='/'>Login</Link>
                         <Link className='btn btn-light btn-sm' to='/register'>Register</Link>
                        </>
                     )}
                    </div>
            </div>
        </div>
    </nav>
  );
};

export default Navbar;