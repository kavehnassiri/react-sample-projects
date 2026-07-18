import { createContext, useContext } from "react";

const WordleContext = createContext();

export const useWordle = () => {
  return useContext(WordleContext);
};

export default WordleContext;
