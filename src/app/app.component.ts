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
companies = [
  {
    name: 'TCS',
    location: 'Mumbai',
    employees: 500000,
    domain: 'IT Services'
  },
  {
    name: 'Infosys',
    location: 'Bangalore',
    employees: 300000,
    domain: 'IT Consulting'
  },
  {
    name: 'Wipro',
    location: 'Pune',
    employees: 250000,
    domain: 'Technology Solutions'
  },
  {
    name: 'HCL',
    location: 'Noida',
    employees: 220000,
    domain: 'Software Services'
  },
  {
    name: 'Tech Mahindra',
    location: 'Hyderabad',
    employees: 150000,
    domain: 'Digital Transformation'
  }
];
products = [
  {
    name: 'Laptop',
    price: 55000,
    category: 'Electronics',
    inStock: true
  },
  {
    name: 'Mobile',
    price: 25000,
    category: 'Electronics',
    inStock: true
  },
  {
    name: 'Headphones',
    price: 3000,
    category: 'Accessories',
    inStock: false
  },
  {
    name: 'Keyboard',
    price: 1500,
    category: 'Accessories',
    inStock: true
  },
  {
    name: 'Smart Watch',
    price: 12000,
    category: 'Wearables',
    inStock: false
  }
];

mobiles = [
  {
    brand: 'Samsung',
    model: 'Galaxy S23',
    price: 75000,
    storage: '256GB',
    available: true
  },
  {
    brand: 'Apple',
    model: 'iPhone 14',
    price: 85000,
    storage: '128GB',
    available: true
  },
  {
    brand: 'OnePlus',
    model: 'OnePlus 11',
    price: 62000,
    storage: '256GB',
    available: false
  },
  {
    brand: 'Xiaomi',
    model: 'Redmi Note 12',
    price: 18000,
    storage: '128GB',
    available: true
  },
  {
    brand: 'Realme',
    model: 'Realme GT',
    price: 30000,
    storage: '128GB',
    available: false
  }
];



}



