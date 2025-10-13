import { useState } from "react"

export default function Taskform() {
  const [task, setTask] = useState('');
  const [priority, setPriority] = useState('medium');
  const [category, setCategory] = useState('General');

  const handleSubmit = (e) => {
    e.preventDefault(); // stop page reload
    console.log(task, priority, category); // show in console
  };

  return (
    <form id="task-form" onSubmit={handleSubmit}> 
      <div id="inp">
        <input type='text' placeholder='Enter the task'
          onChange={(e)=> setTask(e.target.value)} />
        <button type="submit">Add task</button>
      </div>

      <div id='btns'>
        <select onChange={(e)=> setPriority(e.target.value)}>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="low">low</option>
        </select>

        <select onChange={(e)=>setCategory(e.target.value)}>
          <option value="general">General</option>
          <option value="work">work</option>
          <option value="personal">personal</option>
        </select>
      </div>

      <h1>{task} {priority} {category}</h1>
    </form>
  )
}
