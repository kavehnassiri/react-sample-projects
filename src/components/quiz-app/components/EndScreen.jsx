import { useContext } from "react";
import QuizContext from "../context/QuizContext";
import Questions from "./QuestionBank";
const EndScreen = () => {
  const { score, setScore, setGameState } = useContext(QuizContext);
  const handleClick = () => {
    setScore(0);
    setGameState("menu");
  };
  return (
    <div className="main">
      <h1>Quiz Finished</h1>
      <h3>
        {score} / {Questions.length}
      </h3>
      <button className="btn" onClick={handleClick}>
        Restart
      </button>
    </div>
  );
};

export default EndScreen;
