// "use client";

import { useState } from "react";
import ToDoForm from "./TodoPage";
import TodoTasks from "./TodoTasks";
import { getTodos } from "@/app/actions/actions";

export default function TodoMain() {
  const [editInput, setEditInput] = useState("");

  useEffect(() => {
    getTodos().then(setTodoList);
  }, []);
  console.log(editInput);
  return (
    <>
      <ToDoForm />
      <TodoTasks todoList={todoList} edit={setEditInput} />
    </>
  );
}
