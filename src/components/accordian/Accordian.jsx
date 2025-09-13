import { useState } from "react";
import data from "./data";
import "./styles.css";
const Accordian = () => {
  const [selected, setSelected] = useState(null);

  const handleSingleSelection = (currentId) => {
    setSelected(currentId === selected ? null : currentId);
  };

  const [multiple, setMultiple] = useState([]);

  const [toggel, setToggel] = useState(false);

  const handleMultiSelection = (currentId) => {
    let cpyMutiple = [...multiple];
    const findIndexOfCurrentId = cpyMutiple.indexOf(currentId);
    if (findIndexOfCurrentId === -1) cpyMutiple.push(currentId);
    else cpyMutiple.splice(findIndexOfCurrentId, 1);
    setMultiple(cpyMutiple);
  };

  return (
    <div className="wrapper">
      <button onClick={() => setToggel(!toggel)}>
        {toggel ? "multiSelection" : "singleSelection"}
      </button>
      <div className="accordian">
        {data && data.length > 0
          ? data.map((dataItem) => (
              <div className="item" key={dataItem.id}>
                <div
                  className="title"
                  onClick={
                    toggel
                      ? () => handleSingleSelection(dataItem.id)
                      : () => handleMultiSelection(dataItem.id)
                  }
                >
                  <h3>{dataItem.question}</h3>
                  <span>+</span>
                </div>
                {selected === dataItem.id ||
                multiple.indexOf(dataItem.id) !== -1 ? (
                  <div className="content">{dataItem.answer}</div>
                ) : null}
              </div>
            ))
          : null}
      </div>
    </div>
  );
};

export default Accordian;
