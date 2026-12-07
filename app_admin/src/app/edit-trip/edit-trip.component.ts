import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TripDataService } from '../services/trip-data.service';
import { Trip } from '../models/trip';

@Component({
  selector: 'app-edit-trip',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-trip.component.html',
  styleUrl: './edit-trip.component.css'
})
export class EditTripComponent implements OnInit {

  editForm!: FormGroup;
  trip!: Trip;
  submitted = false;
  message = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private tripDataService: TripDataService
  ) {}

  ngOnInit(): void {
    const tripCode = localStorage.getItem('tripCode');

    if (!tripCode) {
      this.router.navigate(['']);
      return;
    }

    this.editForm = this.formBuilder.group({
      code: [tripCode, Validators.required],
      name: ['', Validators.required],
      length: ['', Validators.required],
      start: ['', Validators.required],
      resort: ['', Validators.required],
      perPerson: ['', Validators.required],
      image: ['', Validators.required],
      description: ['', Validators.required]
    });

    this.tripDataService.getTrip(tripCode).subscribe({
      next: (value) => {
        if (value.length > 0) {
          this.trip = value[0];

          this.editForm.patchValue({
            ...this.trip,
            start: this.trip.start.substring(0, 10)
          });

          console.log('Trip retrieved:', tripCode);
        } else {
          this.message = 'No trip retrieved.';
        }
      },
      error: (error) => {
        this.message = 'Unable to retrieve trip.';
        console.error(error);
      }
    });
  }

  public onSubmit(): void {
    this.submitted = true;

    if (this.editForm.valid && this.trip) {
      this.tripDataService.updateTrip({
        ...this.editForm.value,
        code: this.trip.code
      }).subscribe({
        next: (data) => {
          console.log('Trip updated:', data);
          this.router.navigate(['']);
        },
        error: (error) => {
          this.message = 'Unable to update trip.';
          console.error(error);
        }
      });
    }
  }

  get f() {
    return this.editForm.controls;
  }
}
