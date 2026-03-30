import { Component, inject, signal, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../shared/api.service';

export interface Student {
  id: number;
  name: string;
  email: string;
  course: string;
  stars?: number;
}

@Component({
  selector: 'app-students',
  imports: [RouterLink],
  templateUrl: './students.html',
  styleUrl: './students.css'
})
export class Students implements OnInit {
  private apiService = inject(ApiService);
  
  students = signal<Student[]>([]);
  loading = signal(true);

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.loading.set(true);
    this.apiService.get<Student[]>('students').subscribe({
      next: (data) => {
        this.students.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Erro ao buscar estudantes', err);
        this.loading.set(false);
      }
    });
  }

  deleteStudent(id: number) {
    if (confirm('Tem certeza que deseja remover este aluno?')) {
      this.apiService.delete(`students/${id}`).subscribe({
        next: () => {
          this.students.update(list => list.filter(s => s.id !== id));
        },
        error: (err) => {
          console.error('Erro ao deletar', err);
          alert('Erro ao remover aluno!');
        }
      });
    }
  }
}
