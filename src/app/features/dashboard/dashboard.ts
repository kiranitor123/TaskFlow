// src/app/features/dashboard/dashboard.component.ts
import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../../shared/models/task.model';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { TaskService } from '../../core/auth/services/task.service';
import { TaskCardComponent } from './components/task-card/task-card';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, FormsModule, TaskCardComponent],
    templateUrl: './dashboard.html',
    styleUrls: ['./dashboard.scss']
})
export class DashboardComponent implements OnInit {
    private taskService = inject(TaskService);

    tasks = signal<Task[]>([]);
    loading = signal<boolean>(true);
    error = signal<string | null>(null);

    filterState = signal<string>('all'); // all, completed, pending
    searchTerm = signal<string>('');
    private searchSubject = new Subject<string>();

    filteredTasks = computed(() => {
        let result = this.tasks();

        if (this.searchTerm()) {
            result = result.filter(task =>
                task.title.toLowerCase().includes(this.searchTerm().toLowerCase())
            );
        }

        if (this.filterState() === 'completed') {
            result = result.filter(task => task.completed);
        } else if (this.filterState() === 'pending') {
            result = result.filter(task => !task.completed);
        }

        return result;
    });

    changeFilterState(newState: any) {
        this.filterState.set(newState.target.value);
    }

    ngOnInit() {
        this.loadTasks();
        this.setupSearchDebounce();
    }

    private loadTasks() {
        this.taskService.getTasks().subscribe({
            next: (data) => {
                this.tasks.set(data);
                this.loading.set(false);
            },
            error: () => {
                this.error.set('Error al cargar tareas');
                this.loading.set(false);
            }
        });
    }

    private setupSearchDebounce() {
        this.searchSubject.pipe(
            debounceTime(300),
            distinctUntilChanged()
        ).subscribe(term => {
            this.searchTerm.set(term);
        });
    }

    onSearchChange(term: string) {
        this.searchSubject.next(term);
    }

    trackByTaskId(index: number, task: Task): number {
        return task.id;
    }
}