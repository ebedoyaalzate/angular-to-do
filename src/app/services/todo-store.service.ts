import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map, Observable } from 'rxjs';
import { v4 as uuidv4 } from 'uuid';
import { Todo } from '../models/todo.model';

export type TodoFilter = 'all' | 'pending' | 'done';

@Injectable({
  providedIn: 'root',
})
export class TodoStoreService {
  private readonly _todoList = new BehaviorSubject<Todo[]>([]);
  private readonly _todoFilter = new BehaviorSubject<TodoFilter>('all');
  readonly todoFilter$: Observable<TodoFilter> =
    this._todoFilter.asObservable();
  readonly todoList$: Observable<Todo[]> = this._todoList.asObservable();

  public readonly filteredTodoList$: Observable<Todo[]> = combineLatest([
    this.todoList$,
    this.todoFilter$,
  ]).pipe(map(([todos, filter]) => this.filterTodos(todos, filter)));

  private filterTodos(todos: Todo[], filter: TodoFilter): Todo[] {
    switch (filter) {
      case 'all':
        return todos;
      case 'pending':
        return todos.filter((todo) => todo.status === 'pending');
      case 'done':
        return todos.filter((todo) => todo.status === 'done');
    }
  }

  private updateTodos(updater: (todos: Todo[]) => Todo[]): void {
    const current = this._todoList.value;
    this._todoList.next(updater(current));
  }

  public addTodo(name: string) {
    if (!name) return;
    const newTodo: Todo = {
      name,
      id: uuidv4(),
      status: 'pending',
    };
    this.updateTodos((todos) => [newTodo, ...todos]);
  }

  public deleteItem(id: string) {
    this.updateTodos((todos) => todos.filter((item) => item.id !== id));
  }

  public setFilter(filter: TodoFilter) {
    this._todoFilter.next(filter);
  }

  public toggleTodoItem(id: string) {
    this.updateTodos((todos) =>
      todos.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'pending' ? 'done' : 'pending' }
          : item,
      ),
    );
  }
}
