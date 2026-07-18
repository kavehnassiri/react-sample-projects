import { useCallback, useEffect } from "react";
import ShowKey from "./ShowKey.jsx";
import { useWordle } from "../contexts/WordleContext.jsx";

const Keyboard = () => {
  const { onSelector, onDELETE, onENTER, disabledLetters } = useWordle();
  const key1 = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
  const key2 = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];
  const key3 = ["Z", "X", "C", "V", "B", "N", "M"];

  const handleKeyBoard = useCallback((event) => {
    if (event.key === "Enter") {
      onENTER();
    } else if (event.key === "Backspace") {
      onDELETE();
    } else {
      key1.forEach((key) => {
        if (event.key.toUpperCase() === key) {
          onSelector(key);
        }
      });
      key2.forEach((key) => {
        if (event.key.toUpperCase() === key) {
          onSelector(key);
        }
      });
      key3.forEach((key) => {
        if (event.key.toUpperCase() === key) {
          onSelector(key);
        }
      });
    }
  });

  useEffect(() => {
    document.addEventListener("keydown", handleKeyBoard);

    return () => {
      document.removeEventListener("keydown", handleKeyBoard);
    };
  }, [handleKeyBoard]);

  return (
    <div className="keyboard" onKeyDown={handleKeyBoard}>
      <div className="line1">
        {key1.map((key) => {
          return (
            <ShowKey keyVal={key} disabled={disabledLetters.includes(key)} />
          );
        })}
      </div>
      <div className="line2">
        {key2.map((key) => {
          return (
            <ShowKey keyVal={key} disabled={disabledLetters.includes(key)} />
          );
        })}
      </div>
      <div className="line3">
        <ShowKey keyVal={"ENTER"} bigKey />
        {key3.map((key) => {
          return (
            <ShowKey keyVal={key} disabled={disabledLetters.includes(key)} />
          );
        })}
        <ShowKey keyVal={"DELETE"} bigKey />
      </div>
    </div>
  );
};

export default Keyboard;
