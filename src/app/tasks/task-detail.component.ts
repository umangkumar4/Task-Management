import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Task } from '../models/task.model';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.component.html',
  styleUrls: ['./task-detail.component.css']
})
export class TaskDetailComponent implements OnInit {
  task?: Task;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      this.router.navigate(['/tasks']);
      return;
    }
    this.task = this.taskService.getTaskById(id);
    this.loading = false;
  }

  edit() {
    if (!this.task) return;
    this.router.navigate(['/tasks/edit', this.task.id]);
  }

  back() {
    this.router.navigate(['/tasks']);
  }
}
