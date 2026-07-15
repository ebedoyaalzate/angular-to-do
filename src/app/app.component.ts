import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TodosFilterComponent } from './components/todos-filter/todos-filter.component';
import { TodoItemComponent } from './components/todo-item/todo-item.component';
import { CommonModule } from '@angular/common';
import { TodoStoreService } from './services/todo-store.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TodosFilterComponent, TodoItemComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  constructor(private todoStoreService: TodoStoreService) {}
  readonly todoList$ = this.todoStoreService.filteredTodoList$;

  addNewItem(input: HTMLInputElement) {
    this.todoStoreService.addTodo(input.value);
    input.value = '';
  }

  deleteItem(id: string) {
    this.todoStoreService.deleteItem(id);
  }
}
