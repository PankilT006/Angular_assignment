import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule,  } from '@angular/common';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule,NgIf],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {

  user = {
    name: '',
    email: ''
  };
show=true
  getOtp() {
    alert(`OTP sent to ${this.user.email}`);
  }
}
