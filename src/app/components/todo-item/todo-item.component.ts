import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { Todo } from '../../models/todo.model';
import { TodoStoreService } from '../../services/todo-store.service';

@Component({
  selector: 'app-todo-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './todo-item.component.html',
  styleUrl: './todo-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodoItemComponent {
  @Input() item: Todo = {} as Todo;
  @Output() deleteItem = new EventEmitter<string>();

  constructor(private todoStoreService: TodoStoreService) {}

  toggleTodo(id: string) {
    this.todoStoreService.toggleTodoItem(id);
  }
}
