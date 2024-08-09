import { Button, TextInput } from 'flowbite-react';
import React, { useState } from 'react'
import DepartementItem from './components/DepartementItem';

function DepartmentScreen() {
    let [input, setInput] = useState("");
  let [todo, SetTodo] = useState([]);
  function changeData(e) {
    setInput(e.target.value);
  }
  function save() {
    if (input == "") {
      alert("must enter value");
    } else {
      SetTodo([...todo, { title: input, isDone: false, isEdit: false }]);
      setInput("");
    }
  }
  function changeDone(index) {
    todo[index].isDone = !todo[index].isDone; // change in memeory
    SetTodo([...todo]);
  }
  function deleteTodo(index) {
    todo.splice(index, 1);
    SetTodo([...todo]);
  }
  function editTodo(index){
    todo.isEdit = !todo.isEdit;
    console.log(todo.isEdit)
    localStorage.setItem('index',index);
    input=todo[index].title;
    setInput(input);
  }
  function edit(){
    todo.isEdit = !todo.isEdit;
    let index = localStorage.getItem('index');
    todo[index].title = input;
    SetTodo([...todo]);
    setInput("");
  }
  return (
    <div className="mx-auto w-[80vw]">
      <div className=" w-[80vw] flex justify-center">
        <TextInput
        value={input}
        onChange={changeData}
        id="username3"
        type="text"
        addon={<div onClick={!todo.isEdit ? save : edit} className="border-none w-fit text-nowrap h-10 pt-2.5">{!todo.isEdit ? "Add Department" : "Update Departemnt"}</div>}
        className="border-none h-10 outline-none w-[60vw] m-2"
      />
      </div>
      <ul>
        {todo.map((item, index) => (
          <DepartementItem key={index} title={item.title} editStyle={item.isEdit} index={index} onEdit={editTodo} onDelete={deleteTodo}/>
        ))}
      </ul>
    </div>
  );

}

export default DepartmentScreen