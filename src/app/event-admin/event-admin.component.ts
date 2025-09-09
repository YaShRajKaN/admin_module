import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Rest1Service } from '../rest1.service';
import Event from './Event';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-event-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './event-admin.component.html',
  styleUrls: ['./event-admin.component.css']
})
export class EventAdminComponent implements OnInit {
  categoryOptions: string[] = [];
  selectedCategory: string = '';
  searchTerm: string = '';
  eventList: Event[] = [];

  bDisplayEditForm: boolean = false;
  bDisplayInsertEventForm: boolean = false;

  addOrEditEvent!: FormGroup;
  registrationForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private restService: Rest1Service,
    private router: Router
  ) {
    this.registrationForm = this.fb.group({
      uid: ['', Validators.required],
      pwd: ['', Validators.required],
      cpwd: ['', Validators.required]
    });

    this.addOrEditEvent = this.fb.group({
  id: [''],
  name: [''],
  category: [''],
  type: [''],
  location: [''],
  date: [''],
  organizerId: [''],
  showtime: [''],
  format: [''],
  language: [''],
  tagline: [''],
  imageUrl: ['']
});
  }
  ngOnInit(): void {
    this.getDataFromService();
  }

  getDataFromService(): void {
    this.restService.getAllData().subscribe({
      next: (data: Event[]) => {
        this.eventList = data;
        this.categoryOptions = Array.from(new Set(data.map(e => e.category)));
      },
      error: err => alert('Error fetching data: ' + JSON.stringify(err)),
      complete: () => console.log('Event data loaded')
    });
  }

  filteredEvents(): Event[] {
    return this.eventList.filter(e => {
      const matchesCategory = !this.selectedCategory || e.category === this.selectedCategory;
      const matchesSearch = !this.searchTerm || e.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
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
    type: eventObj.type,
    location: eventObj.location,
    date: eventObj.date,
    organizerId: eventObj.organizerId,
    showtime: eventObj.showtime,
    format: eventObj.format,
    language: eventObj.language,
    tagline: eventObj.tagline,
    imageUrl: eventObj.imageUrl
  });
}


  editDataInService(): void {
    const eventObj: Event = this.addOrEditEvent.value;
    this.restService.updateEvent(eventObj).subscribe({
      next: () => this.getDataFromService(),
      error: err => alert('Error updating data: ' + JSON.stringify(err)),
      complete: () => {
        console.log('Event data updated');
        this.bDisplayEditForm = false;
      }
    });
  }

  addDataInBackend(): void {
    const eventObj: Event = this.addOrEditEvent.value;
    this.restService.addEvent(eventObj).subscribe({
      next: () => this.getDataFromService(),
      error: err => alert('Error adding data: ' + JSON.stringify(err)),
      complete: () => {
        console.log('Event data added');
        this.bDisplayInsertEventForm = false;
      }
    });
  }

  deleteEvent(id: number): void {
    this.restService.deleteEvent(id).subscribe({
      next: () => this.getDataFromService(),
      error: err => alert('Error deleting data: ' + JSON.stringify(err)),
      complete: () => console.log('Event data deleted')
    });
  }
}
