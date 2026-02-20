import React from 'react'
import { Button } from 'react-bootstrap'
import { useDispatch } from 'react-redux';
import { delete_task, done_task } from '../JS/actions';
import DeleteTask from './DeleteTask';
import EditTask from './EditTask';

const TodoModel = ({task}) => {
    const dispatch = useDispatch()
  return (
    <div
      className={`d-flex align-items-center justify-content-between border p-3 my-2 ${task.isDone ? "bg-success-subtle" : "null"}`}
    >
      <div>
        <h3>{task.title}</h3>
        <p>{task.description}</p>
      </div>
      <div className='d-flex gap-3'>
        <Button onClick={()=> dispatch(done_task(task.id))} variant="light">{task.isDone ? "Undone" : "Done"}</Button>
        <EditTask task={task} />
        <DeleteTask task={task} />
      </div>
    </div>
  );
}

export default TodoModel