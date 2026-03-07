import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import {FormsModule} from "@angular/forms"
import { type NewTaskInterface } from './new-task.model';
import { TasksService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  @Input({required:true}) userId!:string;
  @Output() close = new EventEmitter<void>();

  private tasksService = inject(TasksService);

  title = "";
  summary = "";
  date = "";

  onClose(){
    this.close.emit();
  }
  onSubmit(){
    this.tasksService.addTask({
      title: this.title,
      summary: this.summary,
      date: this.date,
    }, this.userId);
    this.close.emit();
  }
}


