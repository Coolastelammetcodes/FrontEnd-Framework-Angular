import { Component } from '@angular/core';
import { Job } from '../add-job-form/add-job-form';

@Component({
  imports: [],
  selector: 'app-job-list',
  styleUrl: './job-list.css',
  templateUrl: './job-list.html',
})
export class JobList {
  jobs: Job[] = [];
}



