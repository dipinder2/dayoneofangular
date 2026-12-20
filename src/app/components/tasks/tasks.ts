import { KeyValuePipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule, KeyValuePipe],
  selector: 'app-tasks',
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})

export class Tasks {
  name = signal('');
  completed = signal(false);
  tasks = signal<Record<string, boolean>>({});
  addTask(){
    if(this.name() == "") return;
    this.tasks.set({...this.tasks(),[this.name()]: this.completed()});
    console.log(this.tasks());
    this.name.set("");
    this.completed.set(false);
  }
  setCompleted(task: string, completed: boolean){
    this.tasks.set({ ...this.tasks(), [task]: completed });
  }
}