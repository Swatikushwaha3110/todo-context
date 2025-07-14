import React, { useCallback, useContext } from 'react'
import ListItem from './ListItem'
import TodoContext from '../Context/TodoContext'

const ListGroup = () => {

  const{todos} = useContext(TodoContext)
  return (
    <ul className='list-group rounded-0 my-2'>
     {
     todos.map((todo)=> <ListItem key={todo.id} 
      todo={todo}/>)
     } 
  </ul>
  )
}

export default ListGroup
