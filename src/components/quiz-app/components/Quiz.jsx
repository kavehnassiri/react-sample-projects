import { useContext, useState } from "react";
import QuizContext from "../context/QuizContext";
import Questions from "./QuestionBank";
const Quiz = () => {
  const { setGameState, score, setScore } = useContext(QuizContext);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [optionChosen, setOptionChosen] = useState("");
  const disabeld = optionChosen !== "" ? false : true;
  const handleClick = () => {
    if (Questions[currentQuestion].answer == optionChosen) {
      setScore((score) => score + 1);
    }
    if (currentQuestion == Questions.length - 1) {
      setGameState("endScreen");
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
    setOptionChosen("");
  };

  console.log("score :", score);
  console.log("currentQuestion", currentQuestion);
  console.log("optionChosen:", optionChosen);
  return (
    <div className="main">
      <h1>{Questions[currentQuestion].prompt}</h1>
      <div className="options">
        <button className="btn" onClick={() => setOptionChosen("A")}>
          {Questions[currentQuestion].optionA}
        </button>
        <button className="btn" onClick={() => setOptionChosen("B")}>
          {Questions[currentQuestion].optionB}
        </button>
        <button className="btn" onClick={() => setOptionChosen("C")}>
          {Questions[currentQuestion].optionC}
        </button>
        <button className="btn" onClick={() => setOptionChosen("D")}>
          {Questions[currentQuestion].optionD}
        </button>
      </div>

      <button onClick={handleClick} className="btn" disabled={disabeld}>
        {currentQuestion == Questions.length - 1
          ? "Finish Questions"
          : "Next Questions"}
      </button>
    </div>
  );
};

export default Quiz;
