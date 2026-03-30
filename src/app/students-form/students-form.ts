import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../shared/api.service';
import { StudentRating } from '../shared/student-rating/student-rating';
import { Student } from '../students/students';

@Component({
  selector: 'app-students-form',
  imports: [ReactiveFormsModule, RouterLink, StudentRating],
  templateUrl: './students-form.html',
  styleUrl: './students-form.css'
})
export class StudentsForm implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private apiService = inject(ApiService);

  // Using the new signal input to receive route params via withComponentInputBinding
  id = input<string>();

  studentForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    course: ['', [Validators.required]]
  });

  isEditMode = signal(false);
  loading = signal(false);
  studentScore = signal(0);

  ngOnInit() {
    const studentId = this.id();
    if (studentId) {
      this.isEditMode.set(true);
      this.loadStudentData(studentId);
    }
  }

  loadStudentData(id: string) {
    this.apiService.get<Student>(`students/${id}`).subscribe({
      next: (student) => {
        this.studentForm.patchValue({
          name: student.name,
          email: student.email,
          course: student.course
        });
        if (student.stars) {
          this.studentScore.set(student.stars);
        }
      },
      error: (err) => {
        console.error('Erro ao carregar o aluno', err);
      }
    });
  }

  onSubmit() {
    if (this.studentForm.valid) {
      this.loading.set(true);
      const studentData = {
        ...this.studentForm.value,
        stars: this.studentScore()
      };

      if (this.isEditMode() && this.id()) {
        this.apiService.put(`students/${this.id()}`, studentData).subscribe({
          next: () => {
             this.loading.set(false);
             this.router.navigate(['/students']);
          },
          error: (err) => {
             console.error(err);
             this.loading.set(false);
          }
        });
      } else {
        this.apiService.post('students', studentData).subscribe({
          next: () => {
             this.loading.set(false);
             this.router.navigate(['/students']);
          },
          error: (err) => {
             console.error(err);
             this.loading.set(false);
          }
        });
      }
    } else {
      this.studentForm.markAllAsTouched();
    }
  }

  onRated(newScore: number) {
    this.studentScore.set(newScore);
  }
}
