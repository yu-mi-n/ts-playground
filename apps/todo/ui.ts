import type { Todo, FilterType } from "./types.ts";
import {
  todoInput,
  todoList,
  remainingEl,
  filterAll,
  filterActive,
  filterCompleted,
  errorEl,
} from "./dom.ts";
import { getTodos, getCurrentFilter, getFilteredTodos } from "./state.ts";

export function render(): void {
  clearList();
  const displayTodos = getFilteredTodos();

  if (displayTodos.length === 0) {
    showEmptyMessage();
    updateRemaining();
    return;
  }

  displayTodos.forEach(renderTodoItem);
  updateRemaining();
}

export function updateRemaining(): void {
  const remaining = getTodos().filter((t) => !t.completed).length;
  remainingEl.textContent = `残り：${remaining}件`;
}

export function clearTodoInput(): void {
  todoInput.value = "";
}

export function clearList(): void {
  todoList.innerHTML = "";
}

export function updateFilterButtons(filter: FilterType): void {
  filterAll.classList.remove("active");
  filterActive.classList.remove("active");
  filterCompleted.classList.remove("active");

  if (filter === "all") filterAll.classList.add("active");
  if (filter === "active") filterActive.classList.add("active");
  if (filter === "completed") filterCompleted.classList.add("active");
}

export function showError(message: string): void {
  errorEl.textContent = message;
  errorEl.style.display = "block";

  setTimeout(() => {
    errorEl.style.display = "none";
  }, 3000);
}

export function showEmptyMessage(): void {
  const currentFilter = getCurrentFilter();
  const emptyLi = document.createElement("li");
  emptyLi.className = "empty-message";
  emptyLi.textContent =
    currentFilter === "all"
      ? "Todoがありません"
      : currentFilter === "active"
        ? "未完了のTodoがありません"
        : "完了済みのTodoがありません";

  todoList.appendChild(emptyLi);
}

function createCheckbox(todo: Todo): HTMLInputElement {
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;
  checkbox.dataset.id = String(todo.id);
  return checkbox;
}

function createTextSpan(todo: Todo): HTMLSpanElement {
  const span = document.createElement("span");
  span.textContent = todo.text;
  return span;
}

function createDeleteButton(todo: Todo): HTMLButtonElement {
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "削除";
  deleteBtn.className = "delete-btn";
  deleteBtn.dataset.id = String(todo.id);
  return deleteBtn;
}

export function renderTodoItem(todo: Todo): void {
  const li = document.createElement("li");
  li.className = "todo-item";

  if (todo.completed) {
    li.classList.add("completed");
  }

  const checkbox = createCheckbox(todo);
  // テキスト
  const span = createTextSpan(todo);
  // 削除ボタン
  const deleteBtn = createDeleteButton(todo);

  li.appendChild(checkbox);
  li.appendChild(span);
  li.appendChild(deleteBtn);

  todoList.appendChild(li);
}
