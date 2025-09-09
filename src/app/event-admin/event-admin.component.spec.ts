import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Rest1Service } from '../rest1.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({

  selector: 'app-event-admin',

  standalone: true,

  imports: [CommonModule, ReactiveFormsModule, FormsModule, NgxPaginationModule],

  templateUrl: './event-admin.component.html',

  styleUrls: ['./event-admin.component.css'],

})

export class EventAdminComponent implements OnInit {
searchTerm: any;

addDataInBackend() {
throw new Error('Method not implemented.');
}

onFileSelected($event: globalThis.Event) {
throw new Error('Method not implemented.');
}

onImageSelected($event: globalThis.Event) {
throw new Error('Method not implemented.');
}

  eventList: Event[] = [];

  categoryOptions: string[] = [];

  selectedCategory: string = '';

  bDisplayEditForm: boolean = false;

  bDisplayInsertEventForm: boolean = false;

  addOrEditEvent!: FormGroup;

  constructor(

    private fb: FormBuilder,

    private restService: Rest1Service,

    private router: Router

  ) {

    this.addOrEditEvent = this.fb.group({

      id: [''],

      name: [''],

      category: [''],

      location: [''],

      date: [''],

      organizerId: [''],

      imageUrl: [''],

    });

  }



  ngOnInit(): void {
    this.getDataFromService();
  }

  getDataFromService(): void {
    this.restService.getAllData().subscribe({
      next: (data: Event[]) => { 
        this.eventList = data;
      },
      error: (err) => alert('Error fetching data: ' + JSON.stringify(err)),
      complete: () => console.log('Event data loaded'),
    });
  }

  filteredEvents(): Event[] {
    if (!this.selectedCategory) return this.eventList;
    return this.eventList.filter((e) => e.category === this.selectedCategory);
  }

  displayAddEvent(): void {

    this.addOrEditEvent.reset();

    this.bDisplayInsertEventForm = true;

    this.bDisplayEditForm = false;

  }

  editEvent(eventObj: Event): void {

    this.bDisplayEditForm = true;

    this.bDisplayInsertEventForm = false;

    this.addOrEditEvent.patchValue({

      id: eventObj.id,

      name: eventObj.name,

      category: eventObj.category,

      location: eventObj.location,

      date: eventObj.date,

      organizerId: eventObj.organizerId,

      imageUrl: eventObj.imageUrl,

    });

  }

editDataInService(): void {

let eventObj: Event = this.addOrEditEvent.value;

this.restService.updateEvent(eventObj).subscribe({

 next: (data: Event) => {

 this.getDataFromService();
},

 error: (err: any) => alert('Error updating data: ' + JSON.stringify(err)),

 complete: () => {

 console.log('Event data updated');

 this.bDisplayEditForm = false;

},

 });

}

deleteEvent(id: number): void {

this.restService.deleteEvent(id).subscribe({

next: () => this.getDataFromService(),

error: (err) => alert('Error deleting data: ' + JSON.stringify(err)),

complete: () => console.log('Event data deleted'),
});

 }

}
interface Event {
  id: number;
  name: string;
  category: string;
  type: string;
  location: string;
  date: string;
  organizerId: number;
  showtime: string;
  format: string;
  language: string;
  tagline: string;
  imageUrl: string;
}

