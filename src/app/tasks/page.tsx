"use client";

import { useMutation, useQuery } from "convex/react"
import { api } from "../../../convex/_generated/api";
import { Button } from "@/components/ui/button";

const Taskspage = () => {
  const tasks = useQuery(api.tasks.getTasks);
  const deleteTask = useMutation(api.tasks.deleteTask)
  const addTask = useMutation(api.tasks.addTask);
  
  return ( <div className="p-10 flex flex-col gap-4">
    <h1 className="text-5xl"> All tasks are here in real-time.</h1>
      {/* <Input
        value={addTask}
        onChange={(e) => setAddTask(e.target.value)}
        placeholder="Write your task..."
      />
      <Button onClick={handleSubmit}>
        Submit your Task
      </Button> */}
    {tasks?.map((task) => (
      <div key={task._id} className="flex gap-2">
      <span>{task.text}</span>
      <Button 
        onClick={async() =>{
          await deleteTask({id:task._id})
        }}
      >
        Delete Task
      </Button>
      </div>
    ))}
    </div>
  );
};

export default Taskspage;
