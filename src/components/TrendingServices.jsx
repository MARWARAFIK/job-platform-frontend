import React from "react";
import "./TrendingServices.css";

const services = [
  {
    title: "Product & Branding Design",
    image: "/images/service1.jpg",
  },
  {
    title: "Wordpress Development",
    image: "/images/service2.jpg",
  },
  {
    title: "Audio & Video Editing",
    image: "/images/service3.jpg",
  },
  {
    title: "Admin & Customer Support",
    image: "/images/service4.jpg",
  },
  {
    title: "UX / UI Designer",
    image: "/images/service5.jpg",
  },
];

const TrendingServices = () => {
  return (
    <section className="trending-section">
      <div className="container">

        <h2 className="trending-title">Trending Services</h2>
        <p className="trending-subtitle">
          Search all the open positions on the web. Get your own personalized salary
          estimate. Read reviews on over 30000+ companies worldwide.
        </p>

        <div className="services-slider">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <img src={service.image} alt={service.title} />
              <div className="service-overlay">
                <h5>{service.title}</h5>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrendingServices;
