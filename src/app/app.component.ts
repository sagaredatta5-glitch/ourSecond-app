import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Hello Angular';

  skills  = ["Html","css","Js","Ts"]
  Names = ["Datta","Omkar","Gajanan","Ajay"]
  languages = ['English', 'Hindi', 'Marathi', 'Tamil', 'Telugu'];
  frameworks = ['Angular', 'React', 'Vue', 'Next.js', 'Node.js'];
  databases = ['MySQL', 'MongoDB', 'PostgreSQL', 'Firebase', 'SQLite'];
  browsers = ['Chrome', 'Firefox', 'Edge', 'Safari', 'Opera'];
  hobbies = ['Reading', 'Coding', 'Music', 'Travel', 'Gaming'];
  cities = ['Mumbai', 'Pune', 'Delhi', 'Bangalore', 'Hyderabad'];

  students = [
  {
    name: 'Rahul',
    age: 21,
    course: 'Angular',
    grade: 'A'
  },
  {
    name: 'Priya',
    age: 22,
    course: 'JavaScript',
    grade: 'A+'
  },
  {
    name: 'Amit',
    age: 20,
    course: 'TypeScript',
    grade: 'B+'
  },
  {
    name: 'Sneha',
    age: 23,
    course: 'HTML & CSS',
    grade: 'A'
  },
  {
    name: 'Rohit',
    age: 21,
    course: 'Bootstrap',
    grade: 'B'
  }
];

}



