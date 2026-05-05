import { useState } from "react";
import "./quizApp.css";
import Main from "./components/main";
import Quiz from "./components/Quiz";
import EndScreen from "./components/EndScreen";
import QuizContext from "./context/QuizContext";
const QuizApp = () => {
  const [gameState, setGameState] = useState("menu");
  const [score, setScore] = useState(0);
  return (
    <div className="counter">
      <h1>QuizApp</h1>
      <QuizContext.Provider value={{ setGameState, score, setScore }}>
        {gameState === "menu" && <Main />}
        {gameState === "quiz" && <Quiz />}
        {gameState === "endScreen" && <EndScreen />}
      </QuizContext.Provider>
    </div>
  );
};

export default QuizApp;
