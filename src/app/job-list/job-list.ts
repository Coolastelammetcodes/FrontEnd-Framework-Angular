import { Component, Input, input } from '@angular/core';
import { Job } from '../add-job-form/add-job-form';
import { JobCard } from '../job-card/job-card';

@Component({
  imports: [JobCard],
  selector: 'app-job-list',
  templateUrl: './job-list.html',
})
export class JobList {
  @Input() jobs: Job[] = [];
}



