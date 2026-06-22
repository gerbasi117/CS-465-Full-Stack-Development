import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Trip } from '../../models/trip';

@Component({
  selector: 'app-trip-edit',
  standalone: false,
  templateUrl: './trip-edit.component.html',
  styleUrls: ['./trip-edit.component.css']
})
export class TripEditComponent {
  @Input() trip!: Trip;
  @Output() saveTrip = new EventEmitter<Trip>();
  @Output() cancelEdit = new EventEmitter<void>();

  onSubmit(): void {
    this.saveTrip.emit(this.trip);
  }

  onCancel(): void {
    this.cancelEdit.emit();
  }
}
