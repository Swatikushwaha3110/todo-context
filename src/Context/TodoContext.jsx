import { createContext, useState } from "react";

const TodoContext = createContext()

// Provider

export const TodoProvider = ({children}) =>{
    // Read Operation

    const[todos, setTodos] = useState([
        {id : 1 , text : "Banana"},
        {id : 2 , text : "Apple"},
        {id : 3 , text : "Mango"},
        {id : 4 , text : "Orange"}

    ])

    const [edit, setEdit] = useState(
        {
          todo: {},
          editMode: false
        }
      )
    
      // Add Todo
    
      const addTodo = (text) => {
        setTodos([{ text, id: crypto.randomUUID() }, ...todos])
      }
    
      // Delete Todo
    
      const removeTodo = ((oldId) => {
        setTodos(todos.filter((todo) => todo.id !== oldId
        ))
      })
    
      // Edit Todo
    
      const editTodo = (todo) => {
        setEdit({
          todo: todo,
          editMode: true
        })
      }
    
      // Update Todo
       
      const updateTodo = (updatedTodo) =>{
        setTodos(todos.map((todo)=> todo.id === updatedTodo.id ? updatedTodo : todo))
        setEdit({
          todo : {},
          editMode : false
        })
      }
     
    return (
        <TodoContext.Provider value={{todos, addTodo, removeTodo, editTodo, edit, updateTodo}}>
            {children}
        </TodoContext.Provider>
    )
}

export default TodoContext