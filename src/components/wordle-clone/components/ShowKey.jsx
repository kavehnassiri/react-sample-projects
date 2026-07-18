import { useWordle } from "../contexts/WordleContext";

const ShowKey = ({ keyVal, bigKey, disabled }) => {
  const { onSelector, onDELETE, onENTER } = useWordle();
  const selectLetter = () => {
    if (keyVal === "ENTER") {
      onENTER();
    } else if (keyVal === "DELETE") {
      onDELETE();
    } else {
      onSelector(keyVal);
    }
  };
  return (
    <div
      className="key"
      id={bigKey ? "big" : disabled && "disabled"}
      onClick={selectLetter}
    >
      {keyVal}
    </div>
  );
};

export default ShowKey;
