import React from 'react';

const NewsLetter = () => {
  return (
   <>
 <div className="container-xxl py-5">
              <div className="container">
                  <div className="text-center wow fadeInUp" data-wow-delay="0.1s">
                      <h6 className="section-title text-center text-primary text-uppercase">Our Team</h6>
                      <h1 className="mb-5">Explore Our <span className="text-primary text-uppercase">Staffs</span></h1>
                  </div>
                  <div className="row g-4">
                      <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.1s">
                          <div className="rounded shadow overflow-hidden">
                              <div className="position-relative">
                                  <img className="img-fluid" src="img/team-1.jpg" alt="" />
                                  <div className="position-absolute start-50 top-100 translate-middle d-flex align-items-center">
                                      <a className="btn btn-square btn-primary mx-1" href="#"><i className="fab fa-facebook-f"></i></a>
                                      <a className="btn btn-square btn-primary mx-1" href="#"><i className="fab fa-twitter"></i></a>
                                      <a className="btn btn-square btn-primary mx-1" href="#"><i className="fab fa-instagram"></i></a>
                                  </div>
                              </div>
                              <div className="text-center p-4 mt-3">
                                  <h5 className="fw-bold mb-0">Full Name</h5>
                                  <small>Designation</small>
                              </div>
                          </div>
                      </div>
                      <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.3s">
                          <div className="rounded shadow overflow-hidden">
                              <div className="position-relative">
                                  <img className="img-fluid" src="img/team-2.jpg" alt="" />
                                  <div className="position-absolute start-50 top-100 translate-middle d-flex align-items-center">
                                      <a className="btn btn-square btn-primary mx-1" href=""><i className="fab fa-facebook-f"></i></a>
                                      <a className="btn btn-square btn-primary mx-1" href=""><i className="fab fa-twitter"></i></a>
                                      <a className="btn btn-square btn-primary mx-1" href=""><i className="fab fa-instagram"></i></a>
                                  </div>
                              </div>
                              <div className="text-center p-4 mt-3">
                                  <h5 className="fw-bold mb-0">Full Name</h5>
                                  <small>Designation</small>
                              </div>
                          </div>
                      </div>
                      <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.5s">
                          <div className="rounded shadow overflow-hidden">
                              <div className="position-relative">
                                  <img className="img-fluid" src="img/team-3.jpg" alt="" />
                                  <div className="position-absolute start-50 top-100 translate-middle d-flex align-items-center">
                                      <a className="btn btn-square btn-primary mx-1" href=""><i className="fab fa-facebook-f"></i></a>
                                      <a className="btn btn-square btn-primary mx-1" href=""><i className="fab fa-twitter"></i></a>
                                      <a className="btn btn-square btn-primary mx-1" href=""><i className="fab fa-instagram"></i></a>
                                  </div>
                              </div>
                              <div className="text-center p-4 mt-3">
                                  <h5 className="fw-bold mb-0">Full Name</h5>
                                  <small>Designation</small>
                              </div>
                          </div>
                      </div>
                      <div className="col-lg-3 col-md-6 wow fadeInUp" data-wow-delay="0.7s">
                          <div className="rounded shadow overflow-hidden">
                              <div className="position-relative">
                                  <img className="img-fluid" src="img/team-4.jpg" alt="" />
                                  <div className="position-absolute start-50 top-100 translate-middle d-flex align-items-center">
                                      <a className="btn btn-square btn-primary mx-1" href=""><i className="fab fa-facebook-f"></i></a>
                                      <a className="btn btn-square btn-primary mx-1" href=""><i className="fab fa-twitter"></i></a>
                                      <a className="btn btn-square btn-primary mx-1" href=""><i className="fab fa-instagram"></i></a>
                                  </div>
                              </div>
                              <div className="text-center p-4 mt-3">
                                  <h5 className="fw-bold mb-0">Full Name</h5>
                                  <small>Designation</small>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
        </div>
        <div className="container newsletter mt-5 wow fadeIn" data-wow-delay="0.1s">
              <div className="row justify-content-center">
                  <div className="col-lg-10 border rounded p-1">
                      <div className="border rounded text-center p-1">
                          <div className="bg-white rounded text-center p-5">
                              <h4 className="mb-4">Subscribe Our <span className="text-primary text-uppercase">Newsletter</span></h4>
                              <div className="position-relative mx-auto" style={{maxWidth: '400px'}}>
                                  <input className="form-control w-100 py-3 ps-4 pe-5" type="text" placeholder="Enter your email" />
                                  <button type="button" className="btn btn-primary py-2 px-3 position-absolute top-0 end-0 mt-2 me-2">Submit</button>
                              </div>
                          </div>
                      </div>
                  </div>
              </div>
        </div> 
   </>
 );
};

export default NewsLetter;