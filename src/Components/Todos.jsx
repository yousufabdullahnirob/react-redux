import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo } from '../features/todo/todoslice'

function Todos() {
  const todos = useSelector(state => state.todo.todos)
  const dispatch = useDispatch()

  return (
    <>
      <h2 className="text-xl font-semibold mb-2">Todos</h2>
      <ul className="list-none">
        {todos.map((todo) => (
          <li
            className="mt-4 flex justify-between items-center bg-gray-100 p-4 rounded-lg shadow-md"
            key={todo.id}
          >
            <span className="text-gray-900">{todo.text}</span>
            <button
              className="text-red-500 hover:text-red-700"
              onClick={() => dispatch(removeTodo(todo.id))}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </>
  )
}

export default Todos
