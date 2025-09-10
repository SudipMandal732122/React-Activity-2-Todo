import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function TodoList(){
    let [todos,setTodos]=useState([{task:"sample task",id:uuidv4(),isDone:false}]);
    let [newTodo,setNewTodo]=useState("");

    let addNewTask=()=>{
        setTodos((prevTodos)=>{
            return [... prevTodos, {task:newTodo,id:uuidv4(),isDone:false}];
        });
        setNewTodo("");
    };

    let updateTodoValue=(event)=>{
        setNewTodo(event.target.value);
    };

    let deleteTodo=(id)=>{
        setTodos((prevTodos)=>{
            return prevTodos.filter((todo)=>{ return todo.id != id});
        });
    };

    let markAsDoneAll=()=>{
        setTodos((prevTodos)=>{
            return prevTodos.map((todo)=>{
                return {... todo,isDone:true};
            });
        });
    };

    let markAsDone=(id)=>{
        setTodos((prevTodos)=>{
            return prevTodos.map((todo)=>{
                if(todo.id==id){
                    return {...todo, isDone:true};
                }else{
                    return todo;
                } 
            });
        });
    };

    return(
        <div>
            <input 
                placeholder="add a task" 
                value={newTodo}
                onChange={updateTodoValue}
            ></input>
            <br/>
            <br/>
            <button onClick={addNewTask}>Add Task</button>
            <br/>
            <br/>
            <br/>
            <hr/>
            <h3>Task Todo</h3>
            <ul>
                {todos.map((todo)=>(
                    <li key={todo.id}>
                        <span style={{textDecoration: todo.isDone ? "line-through" : "",}}>
                            {todo.task}
                        </span>
                        &nbsp;&nbsp;&nbsp;
                        <button onClick={()=>deleteTodo(todo.id)}>
                            Delete
                        </button>
                        &nbsp;&nbsp;&nbsp;
                        <button onClick={()=>markAsDone(todo.id)}>
                            Mark as done
                        </button>
                    </li>
                ))}
            </ul>
            <br/>
            <br/>
            <button onClick={markAsDoneAll}>Mark as done all</button>
        </div>
    );
}