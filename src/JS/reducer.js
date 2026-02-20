import { ADD_TASK, DELETE_TASK, DONE_TASK, EDIT_TASK } from "./actionTypes";

const initialState = {
  taskList: [
    {
      id: Math.floor(Math.random() * 1000),
      title: "Task 1",
      description: "Description 1",
      isDone: false,
    },
    {
      id: Math.floor(Math.random() * 1000),
      title: "Task 2",
      description: "Description 2",
      isDone: true,
    },
    {
      id: Math.floor(Math.random() * 1000),
      title: "Task 3",
      description: "Description 3",
      isDone: false,
    },
  ],
};

export const todoReducer = (state = initialState, { type, payload }) => {
  switch (type) {
    case DONE_TASK:
      return {
        ...state,
        taskList: state.taskList.map((task) =>
          task.id === payload ? { ...task, isDone: !task.isDone } : task
        ),
      };

    case DELETE_TASK:
        return {
            ...state,
            taskList: state.taskList.filter(task => task.id !== payload)
        }
      
    case ADD_TASK:
        return { ...state, taskList: [payload, ...state.taskList]};

    case EDIT_TASK:
        return {
          ...state,
              taskList: state.taskList.map((task) => task.id === payload.id ? {...task, title: payload.title, description: payload.description} : task)
        }

    default:
      return state;
  }
};
