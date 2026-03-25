import { Component } from '@angular/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-side-toggle',
  imports: [MatSlideToggleModule],
  templateUrl: './side-toggle.html',
  styleUrl: './side-toggle.css',
})
export class SideToggle {}
