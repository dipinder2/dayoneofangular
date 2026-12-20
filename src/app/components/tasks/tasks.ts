import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-tasks',
  templateUrl: './tasks.html',
})

export class Tasks {
  
  name = signal('');
  tasks = signal<string[]>([]);


  addTask(){
    if(this.name() == "") return;
    this.tasks.set([...this.tasks(), this.name()]);
    this.name.set("")
    console.log(this.tasks());

  }
  removeTask(index: number){
    const updatedTasks = [...this.tasks()];
    updatedTasks.splice(index, 1);
    this.tasks.set(updatedTasks);
  }

}
