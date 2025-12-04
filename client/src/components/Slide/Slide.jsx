import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./Slide.scss";
// MENTOR FIX: Importando direto das pastas, sem depender do index.js
import NextArrow from "../Arrows/NextArrow";
import PrevArrow from "../Arrows/PrevArrow";

const Slide = ({ children, slidesToShow, arrowsScroll }) => {
  const settings = {
    slidesToShow: slidesToShow,
    slidesToScroll: arrowsScroll || slidesToShow,
    infinite: true,
    // Passamos os componentes das setas
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    // Responsividade básica para celular não quebrar
    responsive: [
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <div className="slide">
      <div className="container">
        <Slider {...settings}>
          {children}
        </Slider>
      </div>
    </div>
  );
};

export default Slide;