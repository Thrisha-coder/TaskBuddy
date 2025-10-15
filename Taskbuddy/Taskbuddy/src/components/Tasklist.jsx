import React from 'react'

export default function Tasklist({ tasks }, { updatetask} , {deletetask }) {
  return (
    <div>
      <ul>
        {tasks.map((task, index) => (
          <li >
            <div>
              {task.text}
              <small> [{task.priority}]</small>
              <small> ({task.category})</small>
            </div>
            <div>
              <button>Complete</button>
              <button>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
