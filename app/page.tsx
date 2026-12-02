'use client'
import "./main.css"
import { Pen, Trash } from "lucide-react";
import { useRef, useState } from "react";

interface TodoItem {
  completed: boolean;
  text: string;
  isEditing : boolean
}

export default function Home() {
  const [todose , setTodose] = useState<TodoItem[]>([])

  const inputRef = useRef<HTMLInputElement>(null)

  const hanleToDolist = () => {
    if(!inputRef.current) return;
    const text = inputRef.current.value;
    if(!text) {return;}
    const newItem = {completed : false , text , isEditing : false}
    setTodose([...todose, newItem])
    inputRef.current.value = ""
  }

  const handleKeyEnter = (e :React.KeyboardEvent<HTMLInputElement>) => {
    if(e.key === "Enter"){
      hanleToDolist()
    }
  }

  const handleItemDone = (index: number) => { 
    const newTodoes = [...todose]
    newTodoes[index].completed = !newTodoes[index].completed
    setTodose(newTodoes)
  }

  const handleDeleteItem = (index: number) => {
    const newTodoes = [...todose]
    newTodoes.splice(index , 1)
    setTodose(newTodoes)
  }

  const handleEdit = (index:number)=> {
    const newTodoes = [...todose]
    newTodoes[index].isEditing = true;
    setTodose(newTodoes)
  }

  const handleSaveEditing = (index:number , newText:string) => {
    const newTodoes = [...todose]
    newTodoes[index].text = newText
    newTodoes[index].isEditing = false
    setTodose(newTodoes)
  }

  return (
    <div className="mainDiv">
      <h1>To Do List</h1>

      <div className="to-do-container">
        <div className="addTask">
          <input onKeyDown={handleKeyEnter} type="text" ref={inputRef} placeholder="Add New Task ..."/>
          <button onClick={hanleToDolist}>Add</button>
        </div>

        <div className="tastks">
          <ul>
            {todose.map(({text , completed , isEditing} , index) => {
              return( 
                <li key = {index} className={completed ? "done" : ""} >

                  <div className="taskText" onClick={() => !isEditing && handleItemDone(index)}>
                    {isEditing ? (
                      <input className="newInputText" type="text" defaultValue={text} autoFocus 
                      onKeyDown={(e)=> {
                        if (e.key === "Enter"){
                          text = e.currentTarget.value
                          handleSaveEditing(index , text)
                        }
                      }}
                      />) : (<span className="text" >{text}</span>)}
                    
                  </div>
                  <div className="icons">
                    <Pen size={20} color="white" className="edit" onClick={()=> handleEdit(index)}/>
                    <Trash size={20} color="red" className="trash" onClick={()=> handleDeleteItem(index)}/>
                  </div>
                </li> // while i use map , i must use key in element
              )
            })}
          </ul>
        </div>

      </div>

    </div>
  );
}
