import { useState } from "react";

function Tasks()
{
     const [tasks, setTasks] = useState([
    { id: 1, title: "React Practice", completed: false },
    { id: 2, title: "Build Portfolio", completed: false },
    { id: 3, title: "Learn Node.js", completed: true },
  ]);
  const handlChange=(id)=>{
     const res=tasks.map(task=>(
        task.id==id?{...task,completed:!task.completed}:task
     ))
     console.log(res)
     setTasks(res)
  }

  const isall=tasks.every(task=>task.completed==true)
    return(
        <>
          <table>
            <thead>
                <tr>
                    <th>id</th>
                <th>Title</th>

                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                {
                    tasks.map(task=>(
                        <tr key={task.id}>
                            <td>{task.id}</td>
                            <td>{task.title}</td>
                            <td><input type="checkbox" checked={task.completed} onChange={()=>{handlChange(task.id)}}></input></td>
                        </tr>
                    ))
                }
                {isall && <p>All done</p>}
            </tbody>
          </table>
        </>
    )
}
export default Tasks