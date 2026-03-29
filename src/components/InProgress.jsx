import React from 'react'

const InProgress = ({tasks}) => {
  return (
      <div className='h-full w-1/3 bg-zinc-900 rounded-md p-4 text-slate-300'>
          <h1 className='text-xl text-center mb-2'>In Progess</h1>
          <div className='space-y-4'>
            {
              tasks.filter((task) => task.status === "in-progress").map((task) => {
                return <div key={task.id} className='w-full  bg-zinc-700 rounded-md p-4'>
                  <h1 className=' font-semibold text-lg'>{task.title}</h1>
                 <p className='text-sm '> {task.description}</p>
                 <div className='my-2'>Priority: <span className='bg-black px-2 py-1.5 rounded-full text-sm'>{task.priority}</span></div>
                  <div className='mt-4'>
                    {
                      task.tags.map(tag => {
                        return <span className='bg-black px-4 py-2 rounded-full text-md mr-1'>{tag}</span>
                      })
                    }
                 </div>
                </div>
              })
            }
          </div>
        </div>
  )
}

export default InProgress