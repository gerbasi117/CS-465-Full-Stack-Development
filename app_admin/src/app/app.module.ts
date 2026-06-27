import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';

import { AppComponent } from './app.component';
import { LoginComponent } from './components/login/login.component';
import { TripListComponent } from './components/trip-list/trip-list.component';
import { TripCardComponent } from './components/trip-card/trip-card.component';
import { TripEditComponent } from './components/trip-edit/trip-edit.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    TripListComponent,
    TripCardComponent,
    TripEditComponent
  ],
  imports: [
    BrowserModule,
    FormsModule
  ],
  providers: [
    provideHttpClient()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
