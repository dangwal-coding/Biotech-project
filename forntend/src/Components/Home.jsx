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
                    <h2 className="fw-bold pb-3" style={{ textDecoration: 'underline' }}>We Cover The Whole Spectrum</h2>
                </div>
                <SplideComponent />
            </div>
            <div className="mt-5 mb-5" style={{
                backgroundImage: 'linear-gradient(to right, rgb(0, 81, 195), rgb(15, 106, 3))',
                padding: 0
            }}>
                <div className="container-fluid">
                    <div className="row p-5 m-0">
                        <div className="col-lg-6 text-light">
                            <h3>About Biotech Park</h3>
                            <hr />
                            <p style={{ textAlign: 'justify', color: 'white', fontFamily: 'sans-serif' }}>Welcome to Bio Tech Lucknow, India’s premier research center dedicated to pioneering advancements in biotechnology. As the nation’s number one research hub, we are at the forefront of innovative scientific research, driving breakthroughs that shape the future of healthcare, agriculture, and environmental sustainability. Our state-of-the-art facilities and world-class laboratories are staffed by a team of distinguished scientists and researchers committed to excellence. At Bio Tech Lucknow, we focus on cutting-edge research in genomics, bioinformatics, and molecular biology, striving to translate scientific discoveries into practical solutions that benefit society. We pride ourselves on fostering a collaborative environment that encourages creativity and innovation. Our partnerships with leading academic institutions, industry leaders, and government agencies enable us to stay ahead in the rapidly evolving field of biotechnology. Join us in our mission to push the boundaries of science and improve the quality of life through groundbreaking research and sustainable technological advancements. Bio Tech Lucknow is not just a research center; it is a beacon of progress and a catalyst for change in the biotech landscape of India.</p>
                        </div>
                        <div className="col-lg-6 p-2 mt-4 text-center">  <iframe width="90%" className="rop" height="400" src="https://www.youtube.com/embed/n4XnjmavROw?si=xyklZkVLgmroA0bU" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen=""></iframe></div>
                    </div>
                </div>
            </div>
            {/* our mentor section start here */}
            <div className="container py-5">
                <div className="col" style={{ marginBottom: '3rem' }}>
                    <h2 style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '2.5rem' }}>
                        OUR MENTORS
                    </h2>
                </div>
                <div className="row justify-content-center g-4">
                    <div className="col-lg-3 col-md-6 col-sm-12">
                        <div className="card h-100 text-center" style={{
                            backgroundColor: 'white',
                            border: 'none',
                            borderRadius: '15px',
                            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                            padding: '30px 20px'
                        }}>
                            <div className="card-body">
                                <div className="mb-3">
                                    <img src={mentor1} alt="Smt. Anandiben Patel" className="img-fluid"
                                        style={{
                                            width: '200px',
                                            height: '200px',
                                            borderRadius: '50%',
                                            objectFit: 'cover',
                                        }} />
                                </div>
                                <h4 style={{

                                    fontSize: '20px',
                                    fontWeight: 'bold',
                                    marginBottom: '10px'
                                }}>
                                    Smt. Anandiben Patel
                                </h4>
                                <p style={{

                                    fontSize: '16px',
                                    lineHeight: '1.5',
                                    margin: '0'
                                }}>
                                    Hon'ble Governor<br />Uttar Pradesh
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12">
                        <div className="card h-100 text-center" style={{
                            backgroundColor: 'white',
                            border: 'none',
                            borderRadius: '15px',
                            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                            padding: '30px 20px',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                        }}>
                            <div className="card-body">
                                <div className="mb-3">
                                    <img src={mentor2} alt="Shri Yogi Adityanath" className="img-fluid"
                                        style={{
                                            width: '200px',
                                            height: '200px',
                                            borderRadius: '50%',
                                            objectFit: 'cover',
                                        }} />
                                </div>
                                <h4 style={{

                                    fontSize: '20px',
                                    fontWeight: 'bold',
                                    marginBottom: '10px'
                                }}>
                                    Shri Yogi Adityanath
                                </h4>
                                <p style={{

                                    fontSize: '16px',
                                    lineHeight: '1.5',
                                    margin: '0'
                                }}>
                                    Hon'ble Chief Minister<br />Uttar Pradesh
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12">
                        <div className="card h-100 text-center" style={{
                            backgroundColor: 'white',
                            border: 'none',
                            borderRadius: '15px',
                            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                            padding: '30px 20px',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                        }}>
                            <div className="card-body">
                                <div className="mb-3">
                                    <img src={mentor3} alt="Shri Anil Kumar" className="img-fluid"
                                        style={{
                                            width: '200px',
                                            height: '200px',
                                            borderRadius: '50%',
                                            objectFit: 'cover'
                                        }} />
                                </div>
                                <h4 style={{

                                    fontSize: '20px',
                                    fontWeight: 'bold',
                                    marginBottom: '10px'
                                }}>
                                    Shri Anil Kumar
                                </h4>
                                <p style={{

                                    fontSize: '16px',
                                    lineHeight: '1.5',
                                    margin: '0'
                                }}>
                                    Hon'ble Cabinet Minister<br />DST, GoUP
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-3 col-md-6 col-sm-12">
                        <div className="card h-100 text-center" style={{
                            backgroundColor: 'white',
                            border: 'none',
                            borderRadius: '15px',
                            boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                            padding: '30px 20px',
                            transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                        }}>
                            <div className="card-body">
                                <div className="mb-3">
                                    <img src={mentor4} alt="Prof. J.P. Pandey" className="img-fluid"
                                        style={{
                                            width: '200px',
                                            height: '200px',
                                            borderRadius: '50%',
                                            objectFit: 'cover'
                                        }} />
                                </div>
                                <h4 style={{

                                    fontSize: '20px',
                                    fontWeight: 'bold',
                                    marginBottom: '10px'
                                }}>
                                    Prof. J.P. Pandey
                                </h4>
                                <p style={{

                                    fontSize: '16px',
                                    lineHeight: '1.5',
                                    margin: '0'
                                }}>
                                    CEO<br />BNM College
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {/* our mentor section end here */}

            <div className="container">
                <div className="row mt-5">
                    <div className="col-sm-12 mt-5 mb-3">
                        <h1 className="asi"><span className="border-line1 border-line" style={{ paddingBottom: "10px" }}>Agriculture</span> Services Industry</h1>
                    </div>
                    <div className="row mt-2">
                        <div className="col-md-6 w100">
                            <hr />
                            <h4 className="text p-2" >1. Agriculture &amp; Health</h4>
                            <hr />
                            <h4 className="text p-2" >2. Chemical &amp; Metrical</h4>
                            <hr />
                            <h4 className="text p-2" >3. Soil Analysis</h4>
                            <hr />
                            <h4 className="text p-2">4. Soil Tillage</h4>
                            <hr />
                        </div>
                        <div className="col-md-6  w100 fh mx-auto text-center" style={{ position: "relative" }}>
                            <img src={ag} className="w-100 a  h-100 mx-auto a1" alt="" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="mt-5 mb-5 py-4" style={{
                backgroundImage: 'linear-gradient(to right, rgb(0, 81, 195), rgb(15, 106, 3))',
                padding: '40px 0'
            }}>
                <h1 className="text-center text-white py-3">Biotech Award Winning Research Project</h1>
                <div className="container">
                    <SplideComponent />
                </div>
            </div>
            {/* new code start here */}
            <div className="container mt-5 mb-5">
                <h2 className="mb-4 fw-bold"><span className="border-line1 border-line" style={{ paddingBottom: "5px" }}>Latest News</span> And Updates</h2>
                <div className="row row-cols-1 row-cols-md-4 g-4 mb-5 mt-4">
                    <div className="col">
                        <div className="card border-0 h-100 shadow">
                            <img src={latest} height="200vh" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <p className="card-text">"On March 13, 2023, a lease was signed for Vatican Shona Agrotech to set up a tissue culture lab at Biotech Park, Lucknow."</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card border-0 h-100 shadow">
                            <img src={latest2} height="200vh" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <p className="card-text">"On February 24, 2023, Awanish Kumar Awasthi visited Biotech Park, Lucknow, and interacted with the incubatees there."</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card border-0 h-100 shadow">
                            <img src={latest3} height="200vh" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <p className="card-text" >"On February 16, 2023, Gene to Protein launched 'GreenRTM dye' and qPCR Mastermix at Biotech Park, inaugurated by Alok Kumar."</p>
                            </div>
                        </div>
                    </div>
                    <div className="col">
                        <div className="card border-0 h-100 shadow">
                            <img src={latest4} height="200vh" className="card-img-top" alt="..." />
                            <div className="card-body">
                                <p className="card-text" >"A two-day workshop on "Production &amp; Cultivation of Cordyceps militaris" was organized from April 22 to 24, 2022."</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-sm-12 mb-5 text-center">
                    <button style={{ height: "45px", width: "100px", backgroundImage: "linear-gradient(to right,rgb(4, 89, 209),rgb(18, 121, 5))", color: "white", border: "0px" }}>Read More</button>
                </div>
            </div>
        </div>
    )
}

export default Home
