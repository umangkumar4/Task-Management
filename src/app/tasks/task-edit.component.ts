import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Task } from '../models/task.model';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-edit',
  templateUrl: './task-edit.component.html',
  styleUrls: ['./task-edit.component.css']
})
export class TaskEditComponent implements OnInit {
  form: FormGroup;
  editing = false;
  taskId?: number;
  isCompleted = false;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      status: ['Pending', Validators.required],
      dueDate: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.editing = true;
      this.taskId = +idParam;
      const t = this.taskService.getTaskById(this.taskId);
      if (t) {
        this.form.patchValue({
          title: t.title,
          description: t.description,
          status: t.status,
          dueDate: t.dueDate.slice(0,10)
        });
        this.isCompleted = t.completed;
      }
    } else {
      // default due date
      this.form.patchValue({ dueDate: new Date().toISOString().slice(0,10) });
    }
  }

  save() {
    if (this.form.invalid) return;
    const payload = this.form.value;
    if (this.editing && this.taskId) {
      const existing = this.taskService.getTaskById(this.taskId);
      if (!existing) return;
      if (existing.completed) return; // should not edit completed
      const updated: Task = {
        ...existing,
        title: payload.title,
        description: payload.description,
        status: payload.status,
        dueDate: new Date(payload.dueDate).toISOString()
      };
      this.taskService.updateTask(updated);
    } else {
      this.taskService.addTask({
        title: payload.title,
        description: payload.description,
        status: payload.status,
        dueDate: new Date(payload.dueDate).toISOString(),
        completed: false
      });
    }
    this.router.navigate(['/tasks']);
  }

  cancel() {
    this.router.navigate(['/tasks']);
  }
}
