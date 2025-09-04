import React from 'react'
import backgroundImage from '../assets/img/Silder2024-08-04_00-59-53.jpg'
import gif from '../assets/img/new1.gif'
import ag from '../assets/img/chimacal.jpg'
import mentor1 from '../assets/img/Govermer.jpg'
import mentor2 from '../assets/img/yogiji.jpg'
import mentor3 from '../assets/img/Minister2.jpg'
import mentor4 from '../assets/img/Prof JP Pandey.jpg'
import latest from '../assets/img/new1.jpg'
import latest2 from '../assets/img/new2.jpg'
import latest3 from '../assets/img/events.jpg'
import latest4 from '../assets/img/eventee.jpg'
import SplideComponent from '../Elements/Splide'

function Home() {
    return (
        <div>
            {/* Hero Section */}
            <div className="container-fluid d-flex align-items-center ps-5" 
                 style={{
                     backgroundImage: `url(${backgroundImage})`,
                     backgroundSize: 'cover',
                     backgroundPosition: 'center',
                     minHeight: '500px'
                 }}>
                <div className="p-4" 
                     style={{
                         width: '45%',
                         backgroundColor: 'rgba(13, 105, 196, 0.7)',
                         borderRadius: '10px'
                     }}>
                    <h5 className="fw-bold text-white" style={{ fontSize: '50px' }}>
                        Functional Biotech Park In North India
                    </h5>
                    <p className="text-white">
                        Bio Tech Park is India's top research center, leading in biotechnology and scientific advancements
                    </p>
                    <button className="btn btn-success">
                        Explore Now
                    </button>
                </div>
            </div>
            
            {/* Announcement Section */}
            <div className="container-fluid pt-5">
                <div className="row g-0">
                    <div className="col-2">
                        <p className="text-white bg-success pt-2 pb-4 fw-bold text-center mb-0">Announcement</p>
                    </div>
                    <div className="col-10 bg-primary">
                        <marquee className="text-white pt-3 pb-2">
                            <img src={gif} alt="img" />
                            Register - Join our webinar on Bioinformatics, "Unlocking the Power of Bioinformatics," on September 14th, 2024, at 11:00 AM!
                            <img src={gif} alt="img" />
                        </marquee>
                    </div>
                </div>
                
                {/* Spectrum Section */}
                <div className="pt-5 ps-5">
                    <h2 className="fw-bold pb-3" style={{ textDecoration: 'underline' }}>
                        We Cover The Whole Spectrum
                    </h2>
                </div>
                <SplideComponent />
            </div>
            
            {/* About Section */}
            <div className="mt-5 mb-5 py-5" 
                 style={{ background: 'linear-gradient(to right, rgb(0, 81, 195), rgb(15, 106, 3))' }}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 text-white">
                            <h3>About Biotech Park</h3>
                            <hr />
                            <p>
                                Welcome to Bio Tech Lucknow, India's premier research center dedicated to pioneering advancements in biotechnology. As the nation's number one research hub, we are at the forefront of innovative scientific research.
                            </p>
                        </div>
                        <div className="col-lg-6 text-center">
                            <div className="ratio ratio-16x9">
                                <iframe 
                                    src="https://www.youtube.com/embed/n4XnjmavROw" 
                                    title="YouTube video player" 
                                    allowFullScreen>
                                </iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Mentors Section */}
            <div className="container py-5">
                <h2 className="mb-5 fw-bold" style={{ textDecoration: 'underline' }}>
                    OUR MENTORS
                </h2>
                <div className="row justify-content-center g-4">
                    <div className="col-lg-3 col-md-6">
                        <div className="card h-100 text-center shadow border-0" style={{ borderRadius: '15px' }}>
                            <div className="card-body p-4">
                                <img src={mentor1} alt="Smt. Anandiben Patel" 
                                     className="img-fluid rounded-circle mb-3"
                                     style={{ width: '150px', height: '150px', objectFit: 'cover' }} />
                                <h5>Smt. Anandiben Patel</h5>
                                <p>Hon'ble Governor<br />Uttar Pradesh</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <div className="card h-100 text-center shadow border-0" style={{ borderRadius: '15px' }}>
                            <div className="card-body p-4">
                                <img src={mentor2} alt="Shri Yogi Adityanath" 
                                     className="img-fluid rounded-circle mb-3"
                                     style={{ width: '150px', height: '150px', objectFit: 'cover' }} />
                                <h5>Shri Yogi Adityanath</h5>
                                <p>Hon'ble Chief Minister<br />Uttar Pradesh</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <div className="card h-100 text-center shadow border-0" style={{ borderRadius: '15px' }}>
                            <div className="card-body p-4">
                                <img src={mentor3} alt="Shri Anil Kumar" 
                                     className="img-fluid rounded-circle mb-3"
                                     style={{ width: '150px', height: '150px', objectFit: 'cover' }} />
                                <h5>Shri Anil Kumar</h5>
                                <p>Hon'ble Cabinet Minister<br />DST, GoUP</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <div className="card h-100 text-center shadow border-0" style={{ borderRadius: '15px' }}>
                            <div className="card-body p-4">
                                <img src={mentor4} alt="Prof. J.P. Pandey" 
                                     className="img-fluid rounded-circle mb-3"
                                     style={{ width: '150px', height: '150px', objectFit: 'cover' }} />
                                <h5>Prof. J.P. Pandey</h5>
                                <p>CEO<br />BNM College</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Agriculture Services Section */}
            <div className="container">
                <div className="row mt-5">
                    <div className="col-12 mb-4">
                        <h2 className="fw-bold" style={{ textDecoration: 'underline' }}>
                            Agriculture Services Industry
                        </h2>
                    </div>
                    <div className="col-md-6">
                        <div className="list-group">
                            <div className="list-group-item">1. Agriculture & Health</div>
                            <div className="list-group-item">2. Chemical & Metrical</div>
                            <div className="list-group-item">3. Soil Analysis</div>
                            <div className="list-group-item">4. Soil Tillage</div>
                        </div>
                    </div>
                    <div className="col-md-6 text-center">
                        <img src={ag} className="img-fluid" alt="Agriculture" />
                    </div>
                </div>
            </div>

            {/* Award Section */}
            <div className="mt-5 mb-5 py-4" 
                 style={{ background: 'linear-gradient(to right, rgb(0, 81, 195), rgb(15, 106, 3))' }}>
                <h1 className="text-center text-white py-3">Biotech Award Winning Research Project</h1>
                <div className="container">
                    <SplideComponent />
                </div>
            </div>

            {/* Latest News Section */}
            <div className="container mt-5 mb-5">
                <h2 className="mb-4 fw-bold" style={{ textDecoration: 'underline' }}>
                    Latest News And Updates
                </h2>
                <div className="row g-4">
                    <div className="col-lg-3 col-md-6">
                        <div className="card border-0 h-100 shadow">
                            <img src={latest} className="card-img-top" style={{ height: '200px', objectFit: 'cover' }} alt="News 1" />
                            <div className="card-body">
                                <p className="card-text">
                                    "On March 13, 2023, a lease was signed for Vatican Shona Agrotech to set up a tissue culture lab at Biotech Park, Lucknow."
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <div className="card border-0 h-100 shadow">
                            <img src={latest2} className="card-img-top" style={{ height: '200px', objectFit: 'cover' }} alt="News 2" />
                            <div className="card-body">
                                <p className="card-text">
                                    "On February 24, 2023, Awanish Kumar Awasthi visited Biotech Park, Lucknow, and interacted with the incubatees there."
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <div className="card border-0 h-100 shadow">
                            <img src={latest3} className="card-img-top" style={{ height: '200px', objectFit: 'cover' }} alt="News 3" />
                            <div className="card-body">
                                <p className="card-text">
                                    "On February 16, 2023, Gene to Protein launched 'GreenRTM dye' and qPCR Mastermix at Biotech Park, inaugurated by Alok Kumar."
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6">
                        <div className="card border-0 h-100 shadow">
                            <img src={latest4} className="card-img-top" style={{ height: '200px', objectFit: 'cover' }} alt="News 4" />
                            <div className="card-body">
                                <p className="card-text">
                                    "A two-day workshop on 'Production & Cultivation of Cordyceps militaris' was organized from April 22 to 24, 2022."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="text-center mt-4">
                    <button className="btn btn-primary">Read More</button>
                </div>
            </div>
        </div>
    )
}

export default Home
