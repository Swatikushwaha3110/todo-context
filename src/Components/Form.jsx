import React, { useContext, useEffect, useState } from 'react'
import TodoContext from '../Context/TodoContext'

const Form = () => {

  const{addTodo, edit, updateTodo} = useContext(TodoContext)

  const[text, setText] = useState("")
  
  const handleSubmit = (e) =>{
   e.preventDefault()
   !edit.editMode ? 
   addTodo(text):
  updateTodo({id: edit.todo.id, text : text})
   setText("")
  }

  useEffect(()=>{
    setText(edit.todo.text)
  },[edit])

  return (
    <form className='form-control rounded-0 p-5' onSubmit={(e)=>handleSubmit(e)} >
    <input type="text"placeholder='Enter Text Here' onChange={(e)=>setText(e.target.value)}
    value={text} className='form-control rounded-0' required/>
    <button className='btn btn-success rounded-0 w-100 my-2'>Submit</button>
  </form>
  )
}

export default Form
