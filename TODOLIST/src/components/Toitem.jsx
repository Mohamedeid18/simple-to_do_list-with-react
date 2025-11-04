import tick from '../assets/tick.png'
import cross from '../assets/cross.png'
import not_tick from '../assets/not_tick.png'

const Toitem = ({no,text,display,setTodo}) => {
  const toggle =(no)=>{
    let data =JSON.parse(localStorage.getItem("todos"));
    for (let i = 0; i < data.length; i++) {
      
      if (data[i].no===no) {
        if(data[i].display===""){
          data[i].display= "line-through decoration-pink-500 decoration-4"
        }else{
          data[i].display= ""
        }
        break
      }
    }
    setTodo(data)
  }
  const deleteTask =(no)=>{
    let data =JSON.parse(localStorage.getItem("todos"));
    data= data.filter((task)=>task.no!==no);
    localStorage.setItem('to_do_count',data.length)
    setTodo(data);
  }
  return (
    <div className='flex justify-between mt-4'>
      <div className="flex cursor-pointer" onClick={()=>toggle(no)}>
        {display===""?<img className=' w-8' src={not_tick} alt="" />:<img className='w-8' src={tick} alt="" />}
        <p className={`ps-3 text-teal-600 text-2xl font-semibold ${display}`}>{text}</p>
      </div>
      <div>
        <img className='pe-3 cursor-pointer' src={cross} alt="" onClick={()=>deleteTask(no)} />
      </div>
    </div>
  )
}

export default Toitem