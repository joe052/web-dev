import React from "react";
import { createRoot } from "react-dom/client";
import TodoList from "./src/component";
import Todos from "./src/todos";
import Todos2 from "./src/todos2";

function App() {
  return (
    <div>
      <h1>Hello, React 19!</h1>
      <p>Your index.js file is successfully mapped.</p>

      {/* TO DO LIST COMPONENT */}
      <div>
        {/* <TodoList /> */}
        <Todos2 />
      </div>
    </div>
  );
}

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<App />);
