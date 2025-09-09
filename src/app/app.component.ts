import { Component } from '@angular/core';
import{ FormsModule } from '@angular/forms';
import{ ReactiveFormsModule } from '@angular/forms';  
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone:false,
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'Evontiq';
  constructor(private route:Router) {}
  clicked : boolean = false;
  searchText = '';
  
  eventList = ['Movie', 'Music', 'TV Shows'];
  bButton:boolean=true;
  
  gotoAdmin(){
    this.route.navigate(['/eventAdmin']);
    this.bButton=!this.bButton; 
  }
  gotoUser(){
    this.route.navigate(['/eventUser']);
    this.bButton=!this.bButton;
  }
}


