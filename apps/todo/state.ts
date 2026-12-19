import type { Todo, FilterType } from "./types.ts";
import { save } from "./storage.ts";

let todos: Todo[] = [];
let nextId: number = 1;
let currentFilter: FilterType = "all";

// let state:AppState={
//   todos:[],
//   nextId:1
// };

export function getTodos(): Todo[] {
  return todos;
}

export function getCurrentFilter(): FilterType {
  return currentFilter;
}

export function getTodoById(id: number): Todo | undefined {
  return todos.find((t) => t.id === id);
}

export function getCompletedCount(): number {
  return todos.filter((t) => t.completed).length;
}

export function initState(savedTodos: Todo[]): void {
  todos = savedTodos;
  nextId = getNextId(todos);
}

export function addTodo(text: string): void {
  const newTodo: Todo = {
    id: nextId++,
    text: text,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  todos.push(newTodo);
}

export function saveTodos(): void {
  save("todos", todos);
}

export function deleteTodo(id: number): boolean {
  const prevLength = todos.length;
  todos = todos.filter((t) => t.id !== id);
  return todos.length !== prevLength;
}

export function clearCompleted(): number {
  const completedCount = getCompletedCount();
  todos = todos.filter((t) => !t.completed);
  return completedCount;
}

export function setFilter(filter: FilterType): void {
  currentFilter = filter;
}

export function toggleTodo(id: number): boolean {
  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return false;
  }

  todo.completed = !todo.completed;
  return true;
}

export function getNextId(todos: Todo[]): number {
  if (todos.length === 0) {
    return 1;
  }

  const maxId = Math.max(...todos.map((todo) => todo.id));
  return maxId + 1;
}

export function getFilteredTodos(): Todo[] {
  switch (currentFilter) {
    case "all":
      return todos;
    case "active":
      return todos.filter((t) => !t.completed);
    case "completed":
      return todos.filter((t) => t.completed);
  }
}
