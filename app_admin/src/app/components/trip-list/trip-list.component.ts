import { Component, OnInit } from '@angular/core';
import { Trip } from '../../models/trip';
import { TripDataService } from '../../services/trip-data.service';

@Component({
  selector: 'app-trip-list',
  standalone: false,
  templateUrl: './trip-list.component.html',
  styleUrls: ['./trip-list.component.css']
})
export class TripListComponent implements OnInit {
  trips: Trip[] = [];
  selectedTrip: Trip | null = null;
  message = '';

  newTrip: Trip = this.getEmptyTrip();

  constructor(private tripDataService: TripDataService) {}

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips(): void {
    this.tripDataService.getTrips().subscribe({
      next: (data) => {
        this.trips = data;
        this.message = `Loaded ${data.length} trips.`;
      },
      error: (err) => {
        console.error(err);
        this.message = 'Unable to load trips.';
      }
    });
  }

  getEmptyTrip(): Trip {
    return {
      code: '',
      name: '',
      length: '',
      start: '',
      resort: '',
      perPerson: '',
      image: 'reef1.jpg',
      description: ''
    };
  }

  addTrip(): void {
    this.tripDataService.addTrip(this.newTrip).subscribe({
      next: () => {
        this.message = `Added trip ${this.newTrip.code}.`;
        this.newTrip = this.getEmptyTrip();
        this.loadTrips();
      },
      error: (err) => {
        console.error(err);
        this.message = 'Unable to add trip.';
      }
    });
  }

  editTrip(trip: Trip): void {
    this.selectedTrip = { ...trip };
    this.message = `Editing trip ${trip.code}.`;
  }

  saveTrip(trip: Trip): void {
    this.tripDataService.updateTrip(trip.code, trip).subscribe({
      next: () => {
        this.message = `Updated trip ${trip.code}.`;
        this.selectedTrip = null;
        this.loadTrips();
      },
      error: (err) => {
        console.error(err);
        this.message = 'Unable to update trip.';
      }
    });
  }

  cancelEdit(): void {
    this.selectedTrip = null;
    this.message = 'Edit cancelled.';
  }

  deleteTrip(tripCode: string): void {
    if (!confirm(`Delete trip ${tripCode}?`)) {
      return;
    }

    this.tripDataService.deleteTrip(tripCode).subscribe({
      next: () => {
        this.message = `Deleted trip ${tripCode}.`;
        this.loadTrips();
      },
      error: (err) => {
        console.error(err);
        this.message = 'Unable to delete trip.';
      }
    });
  }
}
