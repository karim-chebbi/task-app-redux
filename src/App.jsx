import React from 'react'
import NavBar from './components/NavBar'
import TodoList from './components/TodoList'

const App = () => {
  return (
    <div className='bg-light'>
      <NavBar />
      <h1 className='text-center py-2'>Task Manager</h1>
      <TodoList />
    </div>
  )
}

export default App