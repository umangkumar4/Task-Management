import { Component, OnInit } from '@angular/core';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { Task, TaskStatus } from '../models/task.model';
import { TaskService } from '../services/task.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-kanban',
  templateUrl: './kanban.component.html',
  styleUrls: ['./kanban.component.css']
})
export class KanbanComponent implements OnInit {
  pending: Task[] = [];
  inProgress: Task[] = [];
  completed: Task[] = [];

  constructor(private taskService: TaskService, private router: Router) { }

  ngOnInit(): void {
    this.loadTasks();
  }

  view(task: Task) {
    this.router.navigate(['/tasks/view', task.id]);
  }

  edit(task: Task) {
    this.router.navigate(['/tasks/edit', task.id]);
  }

  markCompleted(task: Task) {
    if (task.completed) return;
    this.taskService.markCompleted(task.id);
    task.completed = true;
    task.status = 'Completed';
    // reload columns
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe(tasks => {
      this.pending = tasks.filter(t => t.status === 'Pending');
      this.inProgress = tasks.filter(t => t.status === 'In Progress');
      this.completed = tasks.filter(t => t.status === 'Completed');
    });
  }

  drop(event: CdkDragDrop<Task[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      // capture the moved task before transfer (prevents index mixups)
      const movedTask = event.previousContainer.data[event.previousIndex];

      // determine target status based on container id
      let newStatus: TaskStatus = 'Pending';
      if (event.container.id === 'inProgress-list') {
        newStatus = 'In Progress';
      } else if (event.container.id === 'completed-list') {
        newStatus = 'Completed';
      }

      // If moved task is already completed and target is not completed, disallow
      if (movedTask.completed && newStatus !== 'Completed') {
        // nothing to do: prevent move by not transferring
        return;
      }

      // perform the visual transfer
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );

      // update task status and persist
      movedTask.status = newStatus;
      movedTask.completed = newStatus === 'Completed';
      this.taskService.updateTask(movedTask);
      // reload columns from storage so UI shows updated status
      // (keep simple: just reload all tasks)
      this.loadTasks();
    }
  }

  getCardColor(status: TaskStatus): string {
    switch(status) {
      case 'Pending':
        return 'card-pending';
      case 'In Progress':
        return 'card-progress';
      case 'Completed':
        return 'card-completed';
      default:
        return '';
    }
  }

  getStatusIcon(status: TaskStatus): string {
    switch(status) {
      case 'Pending':
        return '⏳';
      case 'In Progress':
        return '⚙️';
      case 'Completed':
        return '✅';
      default:
        return '';
    }
  }
}
