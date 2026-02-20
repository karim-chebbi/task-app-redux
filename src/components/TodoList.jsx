import React, { useState } from 'react'
import TodoModel from './TodoModel'
import { useSelector } from 'react-redux'
import { Dropdown } from 'react-bootstrap';
import AddTask from './AddTask';

const TodoList = () => {
    const tasks = useSelector((state) => state.taskList);

    const [status, setStatus] = useState("All")

    let totalTasks =   tasks.length

    let doneTasks = tasks.filter((task) => task.isDone === true).length

  return (
    <div className="border border-dark rounded w-75 mx-auto my-5 p-5">
      <div className="d-flex justify-content-between align-items-center">
        <AddTask />
        <div className="d-flex gap-2 align-items-center">
          <h6 className="m-0">Filter: </h6>
          <Dropdown>
            <Dropdown.Toggle variant="dark" id="dropdown-basic">
              {status}
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.Item onClick={() => setStatus("All")}>
                All
              </Dropdown.Item>
              <Dropdown.Item onClick={() => setStatus("Done")}>
                Done
              </Dropdown.Item>
              <Dropdown.Item onClick={() => setStatus("Undone")}>
                Undone
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        </div>
      </div>
      <div className="d-flex gap-2 align-items-center py-2 justify-content-center">
        <h5>Score:</h5>
        <h3>
          {" "}
          {doneTasks} / {totalTasks}{" "}
        </h3>
      </div>
      <div>
        {status === "Done"
          ? tasks
              .filter((task) => task.isDone === true)
              .map((task) => <TodoModel task={task} key={task.id} />)
          : status === "Undone"
          ? tasks
              .filter((task) => task.isDone === false)
              .map((task) => <TodoModel task={task} key={task.id} />)
          : tasks.map((task) => <TodoModel task={task} key={task.id} />)}
      </div>
    </div>
  );
}

export default TodoList