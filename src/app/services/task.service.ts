import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { Task, TaskStatus } from '../models/task.model';
import { UrlService } from './url.service';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private storageKey = 'tm_tasks';

  constructor(private http: HttpClient,
    private readonly urlService :UrlService,
  ) { }

  private randomDueDate(): string {
    const days = Math.floor(Math.random() * 30) + 1;
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString();
  }

  private randomStatus(completed: boolean): TaskStatus {
    if (completed) return 'Completed';
    return Math.random() > 0.5 ? 'Pending' : 'In Progress';
  }

  // Load tasks from localStorage or fetch from API and augment
  getTasks(): Observable<Task[]> {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      return of(JSON.parse(stored) as Task[]);
    }
     let params = new HttpParams();
     params = params.append('limit',100)
    return this.http.get<any[]>(this.urlService.GET_TASK,{params}).pipe(
      map(todos => todos.map(t => ({
        id: t.id,
        title: t.title,
        description: 'This is a sample description for the task. Edit as needed.',
        status: this.randomStatus(t.completed),
        dueDate: this.randomDueDate(),
        completed: !!t.completed
      }) as Task)),
      tap(tasks => localStorage.setItem(this.storageKey, JSON.stringify(tasks)))
    );
  }

  private saveAll(tasks: Task[]) {
    localStorage.setItem(this.storageKey, JSON.stringify(tasks));
  }

  getTaskById(id: number): Task | undefined {
    const stored = localStorage.getItem(this.storageKey);
    if (!stored) return undefined;
    const tasks: Task[] = JSON.parse(stored);
    return tasks.find(t => t.id === id);
  }

  addTask(task: Partial<Task>): Task {
    const stored = localStorage.getItem(this.storageKey);
    const tasks: Task[] = stored ? JSON.parse(stored) : [];
    const id = tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1000;
    const newTask: Task = {
      id,
      title: task.title || 'Untitled',
      description: task.description || '',
      status: (task.status || 'Pending') as TaskStatus,
      dueDate: task.dueDate || new Date().toISOString(),
      completed: !!task.completed
    };
    tasks.unshift(newTask);
    this.saveAll(tasks);
    return newTask;
  }

  updateTask(updated: Task): boolean {
    const stored = localStorage.getItem(this.storageKey);
    if (!stored) return false;
    const tasks: Task[] = JSON.parse(stored);
    const idx = tasks.findIndex(t => t.id === updated.id);
    if (idx === -1) return false;
    tasks[idx] = { ...updated };
    this.saveAll(tasks);
    return true;
  }

  markCompleted(id: number): boolean {
    const t = this.getTaskById(id);
    if (!t) return false;
    if (t.completed) return false;
    t.completed = true;
    t.status = 'Completed';
    return this.updateTask(t);
  }
}
