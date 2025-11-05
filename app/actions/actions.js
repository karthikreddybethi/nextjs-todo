"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "../lib/supabase";

export const addTodo = async function (inputFormData) {
  let task = inputFormData.get("task");
  console.log(task);
  if (!task || task.trim() === "") {
    return { error: "Title is required" };
  }

  const { data, error } = await supabase
    .from("Todo List")
    .insert([{ title: task.trim() }])
    .select()
    .single();

  if (error) {
    console.error("Error creating todo:", error);
    return { error: "Failed to create todo" };
  }

  revalidatePath("/");

  return { success: true, data };
};

export const getTodos = async function () {
  const { data, error } = await supabase
    .from("Todo List")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.log("Error fetching todos");
    return [];
  }

  //   revalidatePath("/");
  return data;
};

export const deleteTodo = async function (id) {
  const { data, error } = await supabase
    .from("Todo List")
    .delete()
    .eq("id", id);

  revalidatePath("/");
};

export const updateTodo = async (id, updates) => {
  const { data, error } = await supabase
    .from("Todo List")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  revalidatePath("/");
};

export const toggleTodo = async (id, completed) => {
  console.log("completed", completed);
  return updateTodo(id, { completed: !completed });
};
