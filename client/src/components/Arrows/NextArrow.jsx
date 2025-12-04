import "./Arrows.scss";

// O slider passa automaticamente as props onClick e className
const NextArrow = ({ onClick, className }) => {
  return (
    <div className={`arrow next ${className}`} onClick={onClick}>
      <img src="./media/down.png" alt="next" style={{transform: "rotate(-90deg)"}} />
    </div>
  );
};

export default NextArrow;