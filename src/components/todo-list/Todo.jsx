import { useState } from "react";
import "./style.css";
const ToDo = () => {
  const [task, setTask] = useState("");
  const [todo, setTodo] = useState([]);

  const handleAddClick = () => {
    if (task !== "") {
      setTodo([...todo, task]);
      setTask("");
    }
  };
  const handleDeleteClick = (recievedtask) => {
    const filter = todo.filter((item) => {
      return item != recievedtask;
    });
    setTodo(filter);
  };

  return (
    <div className="counter">
      <main>
        <div className="input">
          <input
            type="text"
            className="input-input"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button className="btn" onClick={handleAddClick}>
            ADD
          </button>
        </div>
        <div>
          {todo
            ? todo.map((item, index) => {
                return (
                  <div className="items" key={index}>
                    <div className="items-show">
                      <h2 className="item">{item}</h2>
                      <input type="checkbox" className="input-ck" />
                    </div>
                    <button
                      className="dbtn"
                      onClick={() => handleDeleteClick(item)}
                    >
                      delete
                    </button>
                  </div>
                );
              })
            : null}
        </div>
      </main>
    </div>
  );
};

export default ToDo;
