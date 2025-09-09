import { Component } from '@angular/core';
import {Router} from '@angular/router';
import { ShareDataService } from '../shareDataService';

@Component({
  selector: 'app-admin-user',
  standalone: false,
  templateUrl: './admin-user.component.html',
  styleUrl: './admin-user.component.css'
})
export class AdminUserComponent {
    clicked : boolean = false;
    constructor(private route : Router , private shareDataObj : ShareDataService){}

    goToUserPage(){
      this.clicked = true;
      this.shareDataObj.updateFlag(this.clicked);
      this.route.navigate(['/manageUsers']);
    }
    goToAdminPage(){
      this.clicked = true;
      this.shareDataObj.updateFlag(this.clicked);
      this.route.navigate(['/manageAdmin']);
    }
}
 