import { useState } from "react";

const Line = ({ symbol, title }) => {
  const [copied, setCopied] = useState(false);
  const [clickToCopy, setClickToCopy] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(symbol);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 500);
    } catch (error) {
      console.error("Copy error: ", error);
    }
  };

  const handleMouseEnter = () => {
    setClickToCopy(true);
  };

  const handleMouseLeave = () => {
    setClickToCopy(false);
  };

  return (
    <div
      className="line"
      onClick={handleCopy}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <p>
        {symbol} {title}
      </p>
      {copied && <p className="copied-msg">Copied!</p>}
      {clickToCopy ? (
        <p className="clickToCopy-msg">Click to copy!</p>
      ) : (
        <p className="clickToCopy-msg"></p>
      )}
    </div>
  );
};

export default Line;
