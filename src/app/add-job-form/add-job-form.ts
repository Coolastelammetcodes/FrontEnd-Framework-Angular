import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

export type jobStatus = | "Applied" | "Offered a job" | "Rejected" | "Interview" ;

export interface Job {
  company: string;
  role: string;
  date: Date;
  status: jobStatus;
}

@Component({
  imports: [FormsModule],
  selector: 'app-add-job-form',
  templateUrl: './add-job-form.html',
})

export class AddJobForm {
  company = "";
  role = "";
  date = "";
  status: jobStatus = "Applied";  

  addJob(){
    const newJob: Job = { 
      company: this.company,
      role: this.role,
      date: new Date(this.date),
      status: this.status  
    }
    
    console.log(newJob);

    this.company = "";
    this.role = "";
    this.date = "";
    this.status = "Applied"
  }
}
