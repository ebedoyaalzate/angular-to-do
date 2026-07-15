import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TodoStoreService } from '../../services/todo-store.service';

@Component({
  selector: 'app-todos-filter',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './todos-filter.component.html',
  styleUrl: './todos-filter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodosFilterComponent {
  protected readonly filterForm = new FormGroup({
    filter: new FormControl<'all' | 'done' | 'pending'>('all', {
      nonNullable: true,
    }),
  });

  constructor(private todoStoreService: TodoStoreService) {}

  setFilter(filter: 'all' | 'done' | 'pending') {
    this.todoStoreService.setFilter(filter);
  }
}
