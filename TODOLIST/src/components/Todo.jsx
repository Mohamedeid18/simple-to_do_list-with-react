import { useEffect, useRef, useState } from "react";
import Toitem from "./Toitem";

const Todo = () => {
  const [count ,setCount] = useState(0);
  const [todo, setTodo] = useState([]);
  const inputRef = useRef(null);

  const addTask = ()=>{
    if (inputRef.current.value.trim() === "") {
    return
    }else{
    setTodo([...todo,{no:count,text:inputRef.current.value,display:''}]);
    setCount(count => count + 1)
    inputRef.current.value ="";
    }

  }
  useEffect(()=>{
    setTimeout(() => {
    console.log(todo);
    localStorage.setItem('todos',JSON.stringify(todo))
    localStorage.setItem('to_do_count',todo.length)
    }, 100);
    
  },[todo])
  useEffect(()=>{
    setTodo(JSON.parse(localStorage.getItem('todos')))
    setCount(Number(localStorage.getItem('to_do_count')));
  },[])
  return (
    <div className="bg-gray-300 h-screen">
      <div className="container mx-auto my-10">
        <h1 className="text-center text-3xl font-semibold mb-4">To Do List</h1>
        <div className="md:w-1/3 mx-auto">
          <div className="bg-white shadow-md rounded-lg p-6">
            <div className="flex mb-10">
              <input
                type="text"
                className="w-full px-4 py-2 mr-2 rounded-lg
                             border-gray-300 focus:outline-none
                              focus:border-blue-500 bg-slate-400"
                id="todo-input"
                placeholder="Add new task"
                required
                ref={inputRef}
                onKeyDown={(e) => {
                  if (e.key === "Enter") addTask();
                }}
              />
              <button
                className="bg-blue-500 hover:bg-blue-700 
                            text-white font-bold py-2 px-4 rounded"
              onClick={()=>addTask()}
              >
                Add
              </button>
            </div>

            <div id="todo-list">
              {todo.map((task,index)=>{
                return <Toitem key={index} no={task.no} text={task.text} display={task.display} setTodo={setTodo} count={count}/>
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Todo;
