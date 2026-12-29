const StarRating = ({ rate = 0, max = 5, size = "1.5rem" }) => {
  return (
    <div className="stars">
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          style={{ "--rate": rate - i, fontSize: size }}
          className="star"
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default StarRating;
