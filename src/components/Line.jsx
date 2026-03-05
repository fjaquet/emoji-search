const Line = ({ symbol, title }) => {
  return (
    <div className="line">
      <p>
        {symbol} {title}
      </p>
    </div>
  );
};

export default Line;
