import React from 'react'
import bimg from '../assets/img/t1.jpg'
function Training() {
  return (
    <div>
      <div className="row">
        <div className="col-12 mt-1 mb-1">
          <h2 className="text-center fw-bold" style={{ padding: '100px', color: 'white', fontSize: '40px', backgroundImage: `linear-gradient(to right,rgba(0, 0, 0, 0.500),rgba(0, 0, 0, 0.60)),url(${bimg})`, backgroundSize: 'cover' }}>Training Programme For Students</h2>
        </div>
      </div>
      <div className="container mt-3">
        <div className="row mt-2">
          <div className="col-sm-12">
            <div className="">

              <h4 className="mt-0">PURPOSE </h4>
              <hr />
                <h6 className="mt-3 mb-4">Biotech park offers training modules to the UG &amp; PG students doing their course in the field of biotechnology, life sciences, agriculture and pharmaceuticals.</h6>
                <div className="row mb-3 g-3">
                  <div className="col-sm-3 border p-3 ms-4">
                    <i className="fa-solid fa-building-columns" style={{ fontSize: '20px' }}></i> &nbsp;&nbsp;&nbsp;<span>Academic requirements</span>
                  </div>
                  <div className="col-sm-3 border ms-2 p-3">
                    <i className="fa-solid fa-computer" style={{ fontSize: '20px' }}></i>&nbsp;&nbsp;&nbsp;<span>Industrial skill development</span>

                  </div>
                  <div className="col-sm-5 border ms-2 p-3">
                    <i className="fa-solid fa-city" style={{ fontSize: '20px' }}></i>&nbsp;&nbsp;&nbsp;&nbsp;<span>Entrepreneurship development in the field of biotechnology.</span>
                  </div>
                </div>

            </div>

            <p className="text-center mt-4">
              "Registration fee of Rs. 500/- to be paid through NEFT; Biotech Park is exempted from GST as per Govt. of India Order/Notification No. 12/2017 dated 28th June 2017."
            </p>

            <h6 className="fw-bold mt-4">AREA OF SPECIALIZATION FOR TRAINING</h6>
            <hr />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Training
