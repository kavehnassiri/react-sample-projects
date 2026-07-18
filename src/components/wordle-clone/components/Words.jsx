import wordBank from "../wordle-bank.txt";
export const BoardDefault = [
  ["", "", "", "", ""],
  ["", "", "", "", ""],
  ["", "", "", "", ""],
  ["", "", "", "", ""],
  ["", "", "", "", ""],
  ["", "", "", "", ""],
];

export const generateWordSet = async () => {
  const result = await fetch(wordBank).then((res) => res.text());

  const wordArr = result.split("\n").map((word) => word.trim().toLowerCase());

  const todaysWord = wordArr[Math.floor(Math.random() * wordArr.length)];

  return {
    wordSet: new Set(wordArr),
    todaysWord,
  };
};
