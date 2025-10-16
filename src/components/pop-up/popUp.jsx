import { useState } from "react";
import Ad from "./ads";
import "./styles.css";
const PopUp = () => {
  const [isShow, setIsShow] = useState(false);
  return (
    <div className="container">
      <button onClick={() => setIsShow(!isShow)}>
        {isShow ? "close popUp":"open popUp"  }
      </button>
      <div>{isShow ? <Ad colse={setIsShow} /> : null}</div>
    </div>
  );
};

export default PopUp;
