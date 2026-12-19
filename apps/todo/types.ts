export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: string;
}

export interface AppState {
  todos: Todo[];
  nextId: number;
}

export type FilterType = "all" | "active" | "completed";