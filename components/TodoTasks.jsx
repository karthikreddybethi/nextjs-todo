"use client";

import { deleteTodo, toggleTodo } from "@/app/actions/actions";

export default function TodoTasks({ todoList, edit }) {
  const handleTodoDelete = (id) => {
    deleteTodo(id);
  };

  return (
    <>
      <div>
        {todoList.map((task) => {
          return (
            <div key={task.id} className="text-white flex gap-2 pb-4">
              <div>
                <input
                  type="checkbox"
                  name="completed"
                  checked={task.completed}
                  onChange={() => toggleTodo(task.id, task.completed)}
                />
              </div>
              <div className={task.completed ? "line-through" : ""}>
                {task.title}
              </div>
              <div>
                <button
                  className="bg-white text-black rounded-md w-15 cursor-pointer mr-2"
                  onClick={() => handleTodoDelete(task.id)}
                >
                  Delete
                </button>

                <button
                  className="bg-white text-black rounded-md w-15 cursor-pointer"
                  onClick={() => {
                    edit(task.title);
                  }}
                >
                  Edit
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
