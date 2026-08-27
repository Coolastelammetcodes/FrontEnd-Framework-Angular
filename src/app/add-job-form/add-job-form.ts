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
  styleUrl: './add-job-form.css',
  templateUrl: './add-job-form.html',
})
export class AddJobForm {
  status: jobStatus = "Applied";  

  

  addJob(){
    const newJob: Job = { 
      company: "ICA City",
      role: "Cashier",
      date: new Date(2026, 5, 12),
      status: this.status  
    }
    
    console.log(newJob);
  }
    
}
