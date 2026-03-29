import InProgress from './InProgress'
import Todo from './Todo'
import Done from './Done'
const DashBoard = ({ tasks }) => {

  return (
      <div className='h-[calc(100%-48px)] bg-zinc-800 mt-2 rounded-md p-6 flex gap-6'>
          <Todo tasks={tasks}/>
          <InProgress tasks={tasks}/>
          <Done tasks={tasks}/>
      </div>
  )
}

export default DashBoard
