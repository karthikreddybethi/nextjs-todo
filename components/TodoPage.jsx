"use client";

import { addTodo } from "@/app/actions/actions";
import { useState } from "react";

function ToDoForm() {
  const [inputValue, setInputValue] = useState("");

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };
  return (
    <>
      <form action={addTodo} className="pb-3">
        <input
          className="border-white border-solid border p-[1rem] block "
          type="text"
          name="task"
          value={inputValue}
          placeholder="Enter the task"
          onChange={(e) => {
            handleInputChange(e);
          }}
        />

        <button type="submit" className="bg-sky-500 hover:bg-red-700">
          Save changes
        </button>
      </form>
    </>
  );
}

export default ToDoForm;
