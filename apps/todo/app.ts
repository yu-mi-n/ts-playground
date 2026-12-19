import type { Todo, FilterType } from "./types.ts";
import { save, load } from "./storage.ts";
import { validateTodoText } from "./validation.ts";

import {
  todoInput,
  addBtn,
  todoList,
  filterAll,
  filterActive,
  filterCompleted,
  clearCompletedBtn,
} from "./dom.ts";

import {
  getTodos,
  getTodoById,
  getCompletedCount,
  initState,
  addTodo,
  deleteTodo,
  clearCompleted,
  setFilter,
  toggleTodo,
} from "./state.ts";


import {
  render,
  clearTodoInput,
  updateFilterButtons,
  showError,
} from "./ui.ts";

function init(): void {
  const saved = load<Todo[]>("todos");
  if (saved !== null) {
    initState(saved);
  }
  render();
}

function handleAddTodo(): void {
  const text = todoInput.value.trim();
  const errorMessage = validateTodoText(text, getTodos());
  if (errorMessage !== null) {
    showError(errorMessage);
    return;
  }

  addTodo(text);
  save("todos", getTodos());
  clearTodoInput();
  render();
}

function handleDeleteTodo(id: number): void {
  const todo = getTodoById(id);
  if (!todo) return;

  const confirmed = confirm(`「${todo.text}」を削除しますか？`);
  if (!confirmed) return;

  if (!deleteTodo(id)) return;
  save("todos", getTodos());
  render();
}

function handleClearCompleted(): void {
  const completedCount = getCompletedCount();
  if (completedCount === 0) {
    showError("削除する完了済みTodoがありません");
    return;
  }

  const confirmed = confirm(`${completedCount}件の完了済みTodoを削除しますか？`);
  if (!confirmed) return;

  clearCompleted();
  save("todos", getTodos());
  render();
}

function handleSetFilter(filter: FilterType): void {
  setFilter(filter);
  updateFilterButtons(filter);
  render();
}

function handleToggleTodo(id: number): void {
  if (!toggleTodo(id)) return;
  save("todos", getTodos());
  render();
}

addBtn.addEventListener("click", handleAddTodo);

todoInput.addEventListener("keypress", (event: KeyboardEvent) => {
  if (event.key === "Enter") {
    handleAddTodo();
  }
});

todoList.addEventListener("click", (event: MouseEvent) => {
  const target = event.target as HTMLElement;

  if (
    target.tagName === "INPUT" &&
    target.getAttribute("type") === "checkbox"
  ) {
    const id = Number((target as HTMLInputElement).dataset.id);
    handleToggleTodo(id);
    return;
  }

  if (target.classList.contains("delete-btn")) {
    const id = Number(target.dataset.id);
    handleDeleteTodo(id);
  }
});

filterAll.addEventListener("click", () => handleSetFilter("all"));
filterActive.addEventListener("click", () => handleSetFilter("active"));
filterCompleted.addEventListener("click", () => handleSetFilter("completed"));

clearCompletedBtn.addEventListener("click", handleClearCompleted);

init();
