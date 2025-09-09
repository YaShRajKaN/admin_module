import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import  Event  from '../app/event-admin/Event';
import { Observable } from 'rxjs';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

@Injectable({
  providedIn: 'root'
})
export class Rest1Service {
  constructor(private rest: HttpClient) {}

  xy(){
    console.log('Message not implemented');
  }
  addEvent(eventObj:Event): Observable<Event>{
      return this.rest.post<Event>('http://localhost:3000/events',eventObj);
  }
  
  evnUrl = 'http://localhost:3000/events';

  

  getAllData(): Observable<any> {
    return this.rest.get(this.evnUrl);
  }

  insertData(eventObj : Event) : Observable<any>{
    return this.rest.post(this.evnUrl, eventObj);
  }

  updateEvent(eventObj : Event) : Observable<any>{
    let evnUpdateURL = this.evnUrl + "/" + eventObj.id;
    return this.rest.put(evnUpdateURL, eventObj);
  }

  deleteEvent(id : number) : Observable<any>{
    let evnDeleteURL = this.evnUrl + "/" + id;
    return this.rest.delete(evnDeleteURL)
  }
}
