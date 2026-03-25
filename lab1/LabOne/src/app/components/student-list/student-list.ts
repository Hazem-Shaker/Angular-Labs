import { Component } from '@angular/core';
import { IStudent } from '../../models/i-student';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-list',
  imports: [FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css',
})
export class StudentListComponent {
  student: IStudent = {
    id: 0,
    name: '',
    age: 0,
    email: '',
    deptId: 0,
  };
  students: IStudent[] = [
    { id: 1, name: 'Ali Ahmed', age: 22, email: 'ali@example.com', deptId: 10 },
    { id: 2, name: 'Mona Mohamed', age: 21, email: 'mona@example.com', deptId: 20 },
    { id: 3, name: 'Samy Salem', age: 23, email: 'samy@example.com', deptId: 10 },
  ];
  addStudent() {
    this.students.push(this.student);
    this.student = { id: 0, name: '', age: 0, email: '', deptId: 0 };
  }
}
