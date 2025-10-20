import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Student {
  name: string;
  surname: string;
  grade: number;
}

@Component({
  selector: 'app-esercizio3',
  imports: [CommonModule, FormsModule],
  templateUrl: './esercizio3.html',
  styleUrl: './esercizio3.css'
})
export class Esercizio3 {
  students: Student[] = [
    { name: "Marco", surname: "Sampietro", grade: 6 },
    { name: "Filippo Pietro", surname: "Neri", grade: 6 },
  ]

  newStudent: Student = { name: '', surname: '', grade: 0 };

  addStudent() {
    if (this.newStudent.name && this.newStudent.surname && this.newStudent.grade >= 0) {
      this.students.push({ ...this.newStudent });
      this.newStudent = { name: '', surname: '', grade: 0 };
    }
  }

  removeStudent(index: number)
  {
    this.students.splice(index, 1);
  }
}
