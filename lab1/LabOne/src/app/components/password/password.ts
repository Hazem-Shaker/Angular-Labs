import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IftaLabelModule } from 'primeng/iftalabel';
import { PasswordModule } from 'primeng/password';

@Component({
  selector: 'app-password',
  imports: [IftaLabelModule, PasswordModule, FormsModule],
  templateUrl: './password.html',
  styleUrl: './password.css',
})
export class Password {
  value!: string;
}
