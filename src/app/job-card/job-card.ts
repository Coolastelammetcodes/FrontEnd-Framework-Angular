import { Component, Input } from '@angular/core';
import { Job } from '../add-job-form/add-job-form';

@Component({
  imports: [],
  selector: 'app-job-card',
  templateUrl: './job-card.html',
})
export class JobCard {
  @Input() job!: Job;
}
