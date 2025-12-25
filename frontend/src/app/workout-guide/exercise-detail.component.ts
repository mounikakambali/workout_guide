import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { exercises, Exercise } from './exercises.data';

@Component({
  selector: 'app-exercise-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './exercise-detail.component.html'
})
export class ExerciseDetailComponent {
  exercise: Exercise | undefined;
  videoUrl: SafeResourceUrl | null = null;

  constructor(private route: ActivatedRoute, private sanitizer: DomSanitizer) {
    const name = this.route.snapshot.paramMap.get('name') || '';
    const decoded = decodeURIComponent(name);
    this.exercise = exercises.find(e => e.name.toLowerCase() === decoded.toLowerCase());
    if (this.exercise) {
      this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl('https://www.youtube.com/embed/' + this.exercise.videoId);
    }
  }
}
