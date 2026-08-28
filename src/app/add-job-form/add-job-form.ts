import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

export type jobStatus = | "Applied" | "Offered a job" | "Rejected" | "Interview" ;

export interface Job {
  company: string;
  role: string;
  date: string;
  status: jobStatus;
}

@Component({
  imports: [FormsModule],
  selector: 'app-add-job-form',
  templateUrl: './add-job-form.html',
})

export class AddJobForm {
  @Output() appliedJob = new EventEmitter<Job>();

  company = "";
  role = "";
  date = new Date().toLocaleDateString('sv-SE');
  status: jobStatus = "Applied";  

  addJob(){
    const newJob: Job = { 
      company: this.company,
      role: this.role,
      date: this.date,
      status: this.status  
    }
    
    this.appliedJob.emit(newJob);

    this.company = "";
    this.role = "";
    this.date = "";
    this.status = "Applied"
  }
}
