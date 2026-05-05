import { useContext } from "react";
import QuizContext from "../context/QuizContext";

const Main = () => {
  const {setGameState } = useContext(QuizContext);
  const handleClick = () => {
    setGameState("quiz");
  };
  return (
    <div className="main">
      <button className="btn" onClick={handleClick}>
        start the game
      </button>
    </div>
  );
};

export default Main;
