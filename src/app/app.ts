import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddJobForm } from './add-job-form/add-job-form';

@Component({
  imports: 
  [
    RouterOutlet,
    AddJobForm
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('vite-project');
}

