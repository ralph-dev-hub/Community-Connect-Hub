import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgForm } from '@angular/forms';
import { AppointmentsService } from '../services/appointments.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'appointment-component',
  imports: [FormsModule, CommonModule],
  templateUrl: './appointment-component.html',
  styleUrl: './appointment-component.css',
})
export class AppointmentComponent {

  @ViewChild('heroCard') heroCard!: ElementRef;

  onMouseMove(e: MouseEvent): void {
    const card = this.heroCard.nativeElement.querySelector('.glass-card');
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    const rotateX = (-y / rect.height) * 12;
    const rotateY = (x / rect.width) * 12;

    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  }

  onMouseLeave(e: MouseEvent): void {
    const card = this.heroCard.nativeElement.querySelector('.glass-card');
    card.style.transform = 'rotateX(0deg) rotateY(0deg)';
  }

  
  
  confirmationMessage: string = '';
  errorMessage: string = '';

  appointment = {
    identity: '',
    preference: '',
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    message: '',
  };

  constructor(private appointmentsService: AppointmentsService) { }

  bookAppointment(form: NgForm) {
    if (form.valid) {
      this.appointmentsService.saveAppointment(this.appointment).subscribe({
        next: (res) => {
          console.log('Appointment booked successfully', res);
          this.confirmationMessage = '✅ Appointment booked successfully!';
          this.errorMessage = '';
          form.resetForm();

          // Clear confirmation message after 3 seconds
          setTimeout(() => {
            this.confirmationMessage = '';
          }, 900);
        },
        error: (err) => {
          console.error('Failed to book appointment', err);
          this.errorMessage = '❌ Failed to book appointment.';
          this.confirmationMessage = '';

          // Clear error message after 3 seconds
          setTimeout(() => {
            this.errorMessage = '';
          }, 3000);
        }
      });
    } else {
      console.log('Form is invalid');
    }
  }

}
