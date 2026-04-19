import { Component, signal } from '@angular/core';
import { Posts } from './posts/posts';
import { Uam } from './directive/uam';
import { Navigation } from './navigation/navigation';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Navigation, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('my-app');
}
