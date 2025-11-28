import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Task } from '../models/task.model';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  filtered: Task[] = [];
  search = '';
  statusFilter: string = 'All';
  sortAsc = true;

  constructor(private taskService: TaskService, private router: Router) { }

  ngOnInit(): void {
    this.taskService.getTasks().subscribe(t => {
      this.tasks = t;
      this.applyFilters();
    });
  }

  applyFilters() {
    const s = this.search.toLowerCase();
    this.filtered = this.tasks.filter(t => {
      const matchesSearch = !s || t.title.toLowerCase().includes(s);
      const matchesStatus = this.statusFilter === 'All' || t.status === this.statusFilter;
      return matchesSearch && matchesStatus;
    });
    this.sortByDueDate();
  }

  sortByDueDate() {
    this.filtered.sort((a, b) => {
      const da = new Date(a.dueDate).getTime();
      const db = new Date(b.dueDate).getTime();
      return this.sortAsc ? da - db : db - da;
    });
  }

  toggleSort() {
    this.sortAsc = !this.sortAsc;
    this.sortByDueDate();
  }

  markCompleted(t: Task) {
    if (t.completed) return;
    this.taskService.markCompleted(t.id);
    t.completed = true;
    t.status = 'Completed';
    this.applyFilters();
  }

  edit(t: Task) {
    this.router.navigate(['/tasks/edit', t.id]);
  }

  newTask() {
    this.router.navigate(['/tasks/new']);
  }

  view(t: Task) {
    this.router.navigate(['/tasks/view', t.id]);
  }
}
