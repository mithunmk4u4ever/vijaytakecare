// src/components/Carousel/Carousel.jsx
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Carousel = () => {
  return (
    <div id="mainCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel">
      {/* Indicators */}
      <div className="carousel-indicators">
        <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="0" className="active"></button>
        <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="1"></button>
        <button type="button" data-bs-target="#mainCarousel" data-bs-slide-to="2"></button>
      </div>

      {/* Slides */}
      <div className="carousel-inner">
        <div className="carousel-item active" data-bs-interval="3000">
          <img
            src="https://images.unsplash.com/photo-1507537297725-24a1c029d3ca"
            className="d-block w-100"
            alt="Slide 1"
          />
          <div className="carousel-caption d-none d-md-block">
            <h3 className="fw-bold">Your Trusted Online Consultation</h3>
            <p>Get expert guidance instantly.</p>
          </div>
        </div>

        <div className="carousel-item" data-bs-interval="3000">
          <img
            src="https://images.unsplash.com/photo-1531988042231-d39a9cc12a9a"
            className="d-block w-100"
            alt="Slide 2"
          />
          <div className="carousel-caption d-none d-md-block">
            <h3 className="fw-bold">Professional Guidance</h3>
            <p>Talk to our experienced consultants anytime.</p>
          </div>
        </div>

        <div className="carousel-item" data-bs-interval="3000">
          <img
            src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
            className="d-block w-100"
            alt="Slide 3"
          />
          <div className="carousel-caption d-none d-md-block">
            <h3 className="fw-bold">Book Your Consultation</h3>
            <p>Simple • Fast • Reliable</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <button className="carousel-control-prev" type="button" data-bs-target="#mainCarousel" data-bs-slide="prev">
        <span className="carousel-control-prev-icon"></span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#mainCarousel" data-bs-slide="next">
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
};

export default Carousel;
