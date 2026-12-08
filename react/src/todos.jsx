import React, { useState } from "react";

/**COMPONENT */
const Todos = () => {
  /**VARIABLES */
  //   const [tasks, setTasks] = useState([
  //     { id: 1, text: "Go to the mall" },
  //     { id: 2, text: "Have a party" },
  //     { id: 3, text: "Clean the house" },
  //   ]);

  const tasks = [
    { id: 1, text: "Go to the mall" },
    { id: 2, text: "Have a party" },
    { id: 3, text: "Clean the house" },
  ];

  tasks.push({ id: 4, text: "Feed the goats" });

  /**FUNCTIONS */
  console.log(tasks);

  /**TEMPLATE */
  return (
    <div>
      <h3>MY TASKS</h3>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            <span>{task.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todos;
