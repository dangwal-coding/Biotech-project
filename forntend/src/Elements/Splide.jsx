import React from 'react';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import img1 from '../assets/img/hitech.jpg';
import img2 from '../assets/img/clean.jpg';
import img3 from '../assets/img/skill.jpg';
import img4 from '../assets/img/infra.jpg';
function SplideComponent() {
    return (
        <div className="container p-4 rounded">
            <Splide
                options={{
                    type: 'loop',
                    perPage: 4,
                    perMove: 1,
                    gap: '1rem',
                    autoplay: true,
                    interval: 2000,
                    pauseOnHover: true,
                    arrows: true,
                    pagination: true,
                }}
                aria-label="Image Cards"
            >
                <SplideSlide>
                    <div className="card h-100 rounded">
                        <img className="card-img-top rounded-top" src={img1} alt="Certification" 
                             style={{ height: '220px', objectFit: 'cover' }} />
                        <div className="card-body d-flex flex-column">
                            <h5 className="card-title text-center">Certification</h5>
                        </div>
                    </div>
                </SplideSlide>
                <SplideSlide>
                    <div className="card h-100 rounded">
                        <img className="card-img-top rounded-top" src={img2} alt="Events" 
                             style={{ height: '220px', objectFit: 'cover' }} />
                        <div className="card-body d-flex flex-column">
                            <h5 className="card-title text-center">Events</h5>
                        </div>
                    </div>
                </SplideSlide>
                <SplideSlide>
                    <div className="card h-100 rounded">
                        <img className="card-img-top rounded-top" src={img3} alt="Skills" 
                             style={{ height: '220px', objectFit: 'cover' }} />
                        <div className="card-body d-flex flex-column">
                            <h5 className="card-title text-center">Skills</h5>
                        </div>
                    </div>
                </SplideSlide>
                <SplideSlide>
                    <div className="card h-100 rounded">
                        <img className="card-img-top rounded-top" src={img4} alt="Infrastructure" 
                             style={{ height: '220px', objectFit: 'cover' }} />
                        <div className="card-body d-flex flex-column">
                            <h5 className="card-title text-center">Infrastructure</h5>
                        </div>
                    </div>
                </SplideSlide>
            </Splide>
        </div>


    );
}

export default SplideComponent
