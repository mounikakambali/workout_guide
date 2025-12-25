import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { exercises, Exercise } from './exercises.data';

@Component({
  selector: 'app-workout-guide',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './workout-guide.component.html',
  styleUrls: ['./workout-guide.component.css']
})
export class WorkoutGuideComponent {
  categories: string[] = [];
  exercises: Exercise[] = exercises;
  selectedCategory: string | null = null;

  constructor(private router: Router) {
    // derive categories from exercises
    const set = new Set<string>();
    this.exercises.forEach(e => set.add(e.category));
    this.categories = Array.from(set);
  }

  openCategory(cat: string) {
    this.selectedCategory = cat;
  }

  getExercisesForSelectedCategory(): Exercise[] {
    if (!this.selectedCategory) return [];
    return this.exercises.filter(e => e.category === this.selectedCategory);
  }

  viewExercise(ex: Exercise) {
    const safe = encodeURIComponent(ex.name);
    this.router.navigate([`/workout-guide/${safe}`]);
  }

  backToCategories() {
    this.selectedCategory = null;
  }

  getImageForCategory(category: string): string {
  switch (category) {
    case 'Strength Training':
      return 'assets/strength.jpg';
    case 'Yoga & Stretching':
      return 'assets/yoga.jpg';
    case 'Cardio':
      return 'assets/cardio.jpg';
    case 'Home Workouts':
      return 'assets/home.jpg';
    default:
      return '';
  }
}

}
