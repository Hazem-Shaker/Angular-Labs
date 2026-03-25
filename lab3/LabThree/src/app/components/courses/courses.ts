import { Component, computed, signal } from '@angular/core';
import { ICourse } from '../../models/icourse';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-courses',
  imports: [CommonModule, FormsModule],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
  courses: ICourse[];
  // selectedCategory: string = 'All';
  selectedCategory = signal<string>('All');
  searchQuery = signal<string>('');

  showCourses = computed(() => {
    return this.courses.filter((course) => {
      const matchesCategory =
        this.selectedCategory() === 'All' || course.category === this.selectedCategory();
      const matchesSearch = course.title.toLowerCase().includes(this.searchQuery().toLowerCase());
      return matchesCategory && matchesSearch;
    });
  });

  constructor() {
    this.courses = [
      {
        id: 1,
        title: 'Angular',
        instructor: 'John Doe',
        price: 100,
        seats: 20,
        Image: 'https://angular.io/assets/images/logos/angular/angular.png',
        category: 'Programming',
      },
      {
        id: 2,
        title: 'React',
        instructor: 'Jane Doe',
        price: 80,
        seats: 2,
        Image: 'https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg',
        category: 'Programming',
      },
      {
        id: 3,
        title: 'Photoshop',
        instructor: 'Jim Doe',
        price: 90,
        seats: 10,
        Image: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Vue.js_Logo_2.svg', // Just placeholder
        category: 'Design',
      },
      {
        id: 4,
        title: 'Digital Marketing',
        instructor: 'Jack Doe',
        price: 70,
        seats: 1,
        Image: 'https://upload.wikimedia.org/wikipedia/commons/d/d9/Node.js_logo.svg', // Just placeholder
        category: 'Marketing',
      },
      {
        id: 5,
        title: 'Business Strategy',
        instructor: 'Jill Doe',
        price: 60,
        seats: 30,
        Image: 'https://upload.wikimedia.org/wikipedia/commons/6/64/Expressjs.png', // Just placeholder
        category: 'Business',
      },
      {
        id: 6,
        title: 'MongoDB',
        instructor: 'Joe Doe',
        price: 50,
        seats: 0,
        Image: 'https://upload.wikimedia.org/wikipedia/commons/0/00/Mongodb-svgrepo-com.svg',
        category: 'Programming',
      },
    ];
  }
  enroll(courseId: number) {
    const course = this.courses.find((c) => c.id === courseId);
    if (course && course.seats > 0) {
      course.seats--;
    }
  }
}
