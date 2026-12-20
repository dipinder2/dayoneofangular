import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Tasks } from './components/tasks/tasks';
@Component({
  imports: [RouterOutlet, Tasks],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('dayone');
}
