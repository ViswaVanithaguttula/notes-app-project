import React, { useState } from 'react'

const App = () => {

   const[title,setTitle]=useState('')
   const[details,setDetails]=useState('')
   const[task,setTask]=useState([])

  const submitHandler = (e)=>{
    e.preventDefault()
    const copyTask = [...task];
    setTask(copyTask)
    copyTask.push({title,details})


    setTitle('')
    setDetails('')
  }
    const deleteNote=(idx)=>{
     const copyTask=[...task];
     copyTask.splice(idx,1)
     setTask(copyTask)
    }
    

  return (
    <div className='h-screen  bg-black text-white lg:flex'>

      <form onSubmit={(e)=>{
        submitHandler(e)
      }}
      className='flex flex-col items-start lg:w-1/2 p-10 gap-4'>

        <h1 className='text-4xl font-bold'>Add Notes</h1>

        <input 
          type="text" 
          placeholder='Enter Notes Heading'
          className='px-5 py-2  w-full font-medium border-2 rounded outline-none' 
          value={title}
          onChange={(e)=>{
            setTitle(e.target.value)
          }}
        />

          
        <textarea
          type="text" 
          placeholder='Write Details here' 
          className='px-5 py-2 h-32 flex items-start flex-row font-medium w-full border-2 rounded outline-none'
          value={details}
          onChange={(e)=>{
            setDetails(e.target.value)
          }}
          >
        </textarea> 

        <button className='bg-white text-black active:scale-95 w-full px-5 py-2 font-medium rounded outline-none'>Add Note</button>
      </form>

      <div className=' lg:w-1/2 lg:border-l-2 bg-gray-900 p-10'>
        <h1 className='text-4xl font-bold'>Recent Notes</h1>
      <div className='flex flex-wrap items-start justify-start gap-5 mt-6 overflow-auto h-[90%]'>
        {task.map(function(elem,idx){
            return  <div key={idx} className=" flex justify-between flex-col items-start h-52 w-40 rounded-2xl  bg-white text-black pt-9 pb-5  px-4 relative bg-cover bg-[url('https://www.onlygfx.com/wp-content/uploads/2022/03/realistic-notebook-notepage-paper-background-2-cover.jpg')] ">
              <div>
              <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
              <p className='mt-4 leading-tight text-xs font-semibold text-gray-600'>{elem.details}</p>
              </div>
              <div>
                <button onClick={()=>{
                  deleteNote(idx)
                }} className='w-30 cursor-pointer active:scale-95 bg-red-500 p-1.5 rounded font-bold text-white text-xs'>Delete</button>
              </div>
            </div>
        }
        )}
      </div>
      </div>

    </div>
  )
}

export default App
