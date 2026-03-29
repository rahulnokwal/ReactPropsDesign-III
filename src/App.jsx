import React from 'react'
import DashBoard from './components/DashBoard';

const App = () => {

  const initialTasks = [
  {
    id: "t-01",
    title: "Solve Array and String problems",
    description: "Complete practice questions focusing on two-pointer techniques and StringBuilder optimization in Java.",
    status: "todo",
    priority: "High",
    tags: ["DSA", "Java"]
  },
  {
    id: "t-02",
    title: "Refactor ShiftSafe-DT pitch deck",
    description: "Finalize the 10-slide presentation deck for the Devtrails University Hackathon.",
    status: "todo",
    priority: "Medium",
    tags: ["Hackathon", "Documentation"]
  },
  {
    id: "t-03",
    title: "Style landing page",
    description: "Implement the new responsive hero section using Tailwind CSS utility classes.",
    status: "in-progress",
    priority: "High",
    tags: ["Frontend", "Tailwind"]
  },
  {
    id: "t-04",
    title: "Add scroll animations",
    description: "Use GSAP to create smooth reveal animations for the feature cards as they enter the viewport.",
    status: "in-progress",
    priority: "Low",
    tags: ["GSAP", "UI/UX"]
  },
  {
    id: "t-05",
    title: "Initialize project setup",
    description: "Scaffold the base architecture and configure routing for the new Svelte dashboard.",
    status: "done",
    priority: "High",
    tags: ["Svelte", "Setup"]
  },
  {
    id: "t-06",
    title: "Review JavaScript closures",
    description: "Read up on lexical scoping and how closures handle state retention in React hooks.",
    status: "done",
    priority: "Medium",
    tags: ["JavaScript", "Theory"]
  }
  ];
  
  return (
    <div className='h-screen w-screen  bg-zinc-900 p-4'>
      <h1 className='h-10 text-white text-center text-3xl'>Mini Task Kanban Board</h1>
    <DashBoard tasks={initialTasks}/>
    </div>
  )
}

export default App