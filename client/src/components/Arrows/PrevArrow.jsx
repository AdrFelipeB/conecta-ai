import "./Arrows.scss";

const PrevArrow = ({ onClick, className }) => {
  return (
    <div className={`arrow prev ${className}`} onClick={onClick}>
      <img src="./media/down.png" alt="prev" style={{transform: "rotate(90deg)"}} />
    </div>
  );
};

export default PrevArrow;