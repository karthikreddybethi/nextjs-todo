import Image from "next/image";
import Link from "next/link";
import ToDoForm from "@/components/TodoPage";
import { getTodos } from "./actions/actions";
import TodoTasks from "@/components/TodoTasks";
import TodoMain from "@/components/TodoMain";

export default async function Home() {
  const todos = await getTodos();

  console.log(todos);

  return (
    <div>
      <main>
        <h1 className="pb-4">My Todos</h1>
        <TodoMain />
      </main>
    </div>
  );
}
