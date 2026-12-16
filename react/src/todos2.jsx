import React, { useState } from "react";

/**CHILD COMPONENT */
function TodoItem({ task, isCompleted }) {
  /**TEMPLATE */
  return (
    <li
      key={task.id}
      style={{
        textDecoration: isCompleted ? "line-through" : "none",
        color: isCompleted ? "gray" : "red",
      }}
    >
      {/* JSX Rule: Wrap JS expressions inside { } */}
      <span>{task.text}</span>
    </li>
  );
}

/**PARENT COMPONENT */
const Todos = () => {
  /**VARIABLES */
  const [tasks, setTasks] = useState([
    { id: 1, text: "Go to the mall" },
    { id: 2, text: "Have a party" },
    { id: 3, text: "Clean the house" },
  ]);

  // const tasks = [
  //   { id: 1, text: "Go to the mall" },
  //   { id: 2, text: "Have a party" },
  //   { id: 3, text: "Clean the house" },
  // ];

  /**FUNCTIONS */
  //   console.log(tasks);
  const addTask = () => {
    // alert("Clicked");
    // tasks.push({ id: 4, text: "Feed the goats" });
    // console.log(tasks);

    const newTask = {
      id: Date.now(),
      text: "Feed the goats",
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  console.log(tasks);

  /**TEMPLATE */
  return (
    <div>
      <h3>IDA'S TASKS</h3>

      <ul>
        {tasks.map((task) => (
          <TodoItem task={task} isCompleted={false} />
        ))}
      </ul>

      <button style={{ cursor: "pointer" }} onClick={() => addTask()}>
        ADD TASK
      </button>
    </div>
  );
};

export default Todos;
