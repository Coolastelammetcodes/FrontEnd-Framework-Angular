import { Component, signal } from '@angular/core';
import { AddJobForm, Job } from './add-job-form/add-job-form';
import { JobList } from './job-list/job-list';

@Component({
  imports: 
  [
    AddJobForm,
    JobList,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('vite-project');

  jobs: Job[] = [];

  addJob(job: Job){
    console.log(`Jobs recieved by App: ${{job}}`);

    this.jobs = [...this.jobs, job];
    // this.jobs.push(job);

    console.log("Jobs", this.jobs);
  }
}

