import { Component , signal} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-tasks',
  // styleUrl: './tasks.css',
  templateUrl: './tasks.html',
})
export class Tasks {
  count = signal(0);
  addone() {
    this.count.set(this.count() + 1);
  }
  subtractone: () => void = () => {
    this.count.set(this.count() - 1);
  };
}
