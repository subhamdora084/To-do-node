import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");

  // Add a new task
  const addTask = () => {
    if (inputValue.trim() !== "") {
      setTasks([...tasks, inputValue]);
      setInputValue("");
    }
  };

  // NEW: Delete a task by its index
  const deleteTask = (indexToDelete) => {
    const updatedTasks = tasks.filter((_, index) => index !== indexToDelete);
    setTasks(updatedTasks);
  };

  return (
    <>
      <div className="container">
        <h2>To-Do List</h2>
        <div className="input-group">
          <input 
            type="text" 
            placeholder="Add a new task..." 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            // Optional: Add task when pressing "Enter"
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
          />
          <button onClick={addTask}>Add</button>
        </div>
        
        <ul className="taskList">
          {tasks.map((task, index) => (
            <li key={index} className="task-item">
              <span>{task}</span>
              {/* NEW: Delete Button */}
              <button 
                className="delete-btn" 
                onClick={() => deleteTask(index)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

export default App