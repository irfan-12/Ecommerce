// import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const AutoSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  const images = [
    "https://rukminim2.flixcart.com/fk-p-flap/1620/270/image/f8dae5ce006b7d54.jpg?q=20",
    "https://rukminim2.flixcart.com/fk-p-flap/1620/270/image/766ea612e03ff01d.jpg?q=20",
    "https://rukminim2.flixcart.com/fk-p-flap/1620/270/image/2f9905cc4b67c99c.jpg?q=20",
    "https://rukminim2.flixcart.com/fk-p-flap/1620/270/image/a6d74b7e7af9bcdc.jpg?q=20",
    "https://rukminim2.flixcart.com/fk-p-flap/1620/270/image/3f976ca32ddc651e.jpg?q=20",
  ];

  return (
    <div style={{ width: "100%", margin: "0 auto", padding: "2rem" }}>
      <Slider {...settings}>
        {images.map((image, index) => (
          <div key={index}>
            <img
              src={image}
              alt={`Slider ${index + 1}`}
              style={{ width: "100%", height: "auto", borderRadius: "10px" }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default AutoSlider;
