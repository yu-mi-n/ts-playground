import type { Todo } from "./types.ts";

export function isDuplicate(text: string, todos: Todo[]): boolean {
  return todos.some((todo) => todo.text.toLowerCase() === text.toLowerCase());
}

export function validateTodoText(text: string, todos: Todo[]): string | null {
  if (text === "") {
    return "Todoを入力してください";
  }

  if (text.length > 100) {
    return "100文字以内で入力してください";
  }

  if (isDuplicate(text, todos)) {
    return "同じTodoが既に存在します";
  }

  return null;
}