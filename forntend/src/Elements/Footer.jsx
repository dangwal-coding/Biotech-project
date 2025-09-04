import React from 'react'
import img2 from '../assets/img/certification.jpg';

function Footer() {
    return (
        <div>
            <div className="row">
                <div className="col-sm-12 footer-outer" style={{
                    backgroundImage: 'linear-gradient(to right,rgb(4, 89, 209),rgb(18, 121, 5))', color: 'white', height: 'auto'
                }}>
                    <div className="container-fluid">
                        <div className="row" style={{ marginTop: '80px' }}>
                            <div className=" col-md-4 ps-5 px-auto text-start p-5 tct">
                                <h5 className="fw-bold tct">Bio Tech Park Lucknow</h5>
                                <p className="text-start tct">
                                    Biotech Park

                                    Sector G, Jankipuram,<br />

                                   Lucknow - 226021

                                    Uttar Pradesh 
                                </p>
                                <p className="text-start mb-0 tct"><i class="fa-solid fa-phone-arrow-down-left"></i><span className="fw-bold"> Phone</span>:91 522 4012091, 2365050  </p>
                                <p className="text-start mt-0 tct"><i class="fa-regular fa-envelopes-bulk"></i><span className="fw-bold"> Email</span>:psceo@biotechpark.org.in</p>
                                <p className="text-start mt-0 tct" style={{ marginTop: '-15px' }}><i class="fa-regular fa-envelopes-bulk"></i><span className="fw-bold"> Email</span>: services@biotechpark.org.in</p>
                                <p className="text-start mt-0 tct" style={{ marginTop: '-15px' }}><i class="fa-regular fa-envelopes-bulk"></i><span className="fw-bold"> Email</span>:psceo@biotechpark.org.in</p>
                                <p className="text-start mt-0 tct" style={{ marginTop: '-15px' }}><i class="fa-regular fa-envelopes-bulk"></i><span className="fw-bold"> Email</span>:trainingprograms@biotechpark.org.in</p></div>
                            <div className="col-6 col-sm-3 col-md-2 footw pt-5">
                                <h4 className="pb-3 ">Bio-Tech Info</h4>
                                <ul style={{ listStyleType: 'none' }}>

                                    <li style={{ textDecoration: 'none', color: 'white' }}><i class="fa-regular fa-arrow-up-right-from-square"></i>  Policies </li>
                                    <li style={{ textDecoration: 'none', color: 'white' }}><i class="fa-regular fa-arrow-up-right-from-square"></i>  Useful Links</li>
                                    <li style={{ textDecoration: 'none', color: 'white' }}><i class="fa-regular fa-arrow-up-right-from-square"></i>  Networks</li>
                                    <li style={{ textDecoration: 'none', color: 'white' }}><i class="fa-regular fa-arrow-up-right-from-square"></i> Research Park </li>
                                    <li style={{ textDecoration: 'none', color: 'white' }}><i class="fa-regular fa-arrow-up-right-from-square"></i> Contact Us</li>
                                </ul>
                            </div>
                            <div className="col-6 col-sm-3  footw pt-5">
                                <h4 className="pb-3">Important Links</h4>
                                <ul style={{ listStyleType: 'none' }}>
                                    <li style={{ textDecoration: 'none', color: 'white' }}><i class="fa-regular fa-arrow-up-right-from-square"></i> Tenders</li>
                                    <li style={{ textDecoration: 'none', color: 'white' }}><i class="fa-regular fa-arrow-up-right-from-square"></i>  Downloads</li>
                                    <li style={{ textDecoration: 'none', color: 'white' }}><i class="fa-regular fa-arrow-up-right-from-square"></i>  E-Calender</li>
                                    <li style={{ textDecoration: 'none', color: 'white' }}>
                                        <i class="fa-regular fa-arrow-up-right-from-square"></i> Directory
                                    </li>
                                    <li style={{ textDecoration: 'none', color: 'white' }}>
                                        <i class="fa-regular fa-arrow-up-right-from-square"></i> WebMail
                                    </li>
                                </ul>
                            </div>
                            <div className="col-sm-4 col-md-3 footw pt-5">
                                <h4 className="pb-3 footw1">Certification</h4>
                                <img src={img2} className="w-100 mb-3" alt="logo" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-sm-12  footer-copy p-3 text-center" style={{ backgroundColor: 'white', color: 'black', border: '1px dashed black' }}>
                    © Copyright 2025 Developed By
                    Kapil Dangwal
                </div>
            </div>
        </div>
    )
}

export default Footer
