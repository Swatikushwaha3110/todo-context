import React, { useContext } from 'react'
import TodoContext, { TodoProvider } from '../Context/TodoContext'

const ListItem = ({todo}) => {

   const {removeTodo, editTodo} = useContext(TodoContext)
  return (
    <li className='list-group-item'>
    <h1>{todo.id}</h1>
    <h2>{todo.text}</h2>
    
      <span className='float-end'>
        <button className='btn btn-danger rounded-0 btn-sm'onClick={()=>removeTodo(todo.id)}>Delete</button>
        <button className='btn btn-warning rounded-0 btn-sm'onClick={()=>editTodo(todo)}>Edit</button>
      </span>
    </li>
  )
}

export default ListItem
