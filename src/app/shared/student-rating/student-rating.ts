import { Component, input, model, output } from '@angular/core';

@Component({
  selector: 'app-student-rating',
  imports: [],
  templateUrl: './student-rating.html',
  styleUrl: './student-rating.css'
})
export class StudentRating {
  // Input received from parent
  title = input<string>('Avaliação');
  
  // Two-way binding model
  score = model<number>(0);
  
  // Output event to parent
  rated = output<number>();

  rate(value: number) {
    this.score.set(value);
    this.rated.emit(value);
  }
}
