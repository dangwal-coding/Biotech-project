import React from 'react'
import logo from '../assets/img/biologo.png'
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <div className="container-fluid p-0 m-0">
            <div className="col-12 bg-primary py-2">
                <div className="row m-0">
                    <div className="col-md-8 col-12 text-white small text-center text-md-start">
                        The Biotech Park Is Open From 10:00 am to 5:00 pm
                    </div>
                    <div className="col-md-4 col-12 text-white text-center text-md-end">
                        <i className="fa-brands fa-facebook bg-success fs-6 p-2 me-2 rounded-circle d-inline-flex align-items-center justify-content-center" style={{ height: '32px', width: '32px' }}></i>
                        <i className="fa-brands fa-twitter bg-success fs-6 p-2 me-2 rounded-circle d-inline-flex align-items-center justify-content-center" style={{ height: '32px', width: '32px' }}></i>
                        <i className="fa-brands fa-square-youtube bg-success fs-6 p-2 me-2 rounded-circle d-inline-flex align-items-center justify-content-center" style={{ height: '32px', width: '32px' }}></i>
                    </div>
                </div>
            </div>
            <div className="container-fluid p-0" style={{ backgroundImage: 'linear-gradient(to right, rgb(0, 81, 195), rgb(15, 106, 3))' }}>
                <nav className="navbar navbar-expand-lg " >
                    <div className="container-fluid px-3">
                        <a className="navbar-brand" style={{ fontSize: '20px', fontWeight: 700, color: 'white' }} href="#">
                            <img src={logo} style={{ height: '60px' }}  alt="img" />&nbsp;<span style={{ fontSize: '25px' }}>Biotech Park, Lucknow</span>
                            <br />
                            <p style={{ fontSize: '16px', marginLeft: '60px', marginTop: '-22px', fontStyle: 'italic', fontWeight: 500 }}>Where cutting edge science prospers...</p>
                        </a>
                        <div>
                            <ul className="navbar-nav text-md-end">
                                <li className="nav-item ">
                                  <Link to={'/'} className="nav-link text-white" >Home |</Link>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link text-white" href="#">The Park |</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link text-white" href="#">Facilities |</a>
                                </li>
                                 <li className="nav-item">
                                    <a className="nav-link text-white" href="#">Skill Development |</a>
                                </li>
                                 <li className="nav-item">
                                    <a className="nav-link text-white" href="#">Business |</a>
                                </li>
                                 <li className="nav-item">
                                    <a className="nav-link text-white" href="#">Success Stories |</a>
                                </li>
                                 <li className="nav-item">
                                    <a className="nav-link text-white" href="#">News & Events |</a>
                                </li>
                                <li className="nav-item">
                                   <Link to={'/Training'} className="nav-link text-white" >Contact</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>
        </div>

    )
}

export default Navbar
