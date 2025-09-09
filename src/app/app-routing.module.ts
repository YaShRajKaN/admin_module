import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EventAdminComponent } from './event-admin/event-admin.component';
import { AppComponent } from './app.component';

const routes: Routes = [
  {path:'home',component:AppComponent},
  { path:'eventAdmin', component:  EventAdminComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
