import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { SidebarComponent } from './components/sidebar/sidebar';
import { StudentListComponent } from './components/student-list/student-list';
import { DatePicker } from './components/date-picker/date-picker';
import { Rating } from './components/rating/rating';
import { Password } from './components/password/password';
import { AutoComplete } from './components/auto-complete/auto-complete';
import { Toolbar } from './components/toolbar/toolbar';
import { Slider } from './components/slider/slider';
import { SideToggle } from './components/side-toggle/side-toggle';
import { Tree } from './components/tree/tree';
import { Stepper } from './components/stepper/stepper';
import { ProgressBar } from './components/progress-bar/progress-bar';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Footer,
    Header,
    SidebarComponent,
    StudentListComponent,
    DatePicker,
    Rating,
    Password,
    AutoComplete,
    Toolbar,
    Slider,
    SideToggle,
    Tree,
    Stepper,
    ProgressBar,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
