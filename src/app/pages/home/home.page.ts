import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common'
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonIcon, IonButton, IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonNote, IonToggle, IonInput } from '@ionic/angular';

import { ThemeService } from '../../services/theme.services';

import { Workout } from '../../data/workout';
import { WorkoutService } from '../../services/workout.service';
import { NavComponent } from '../../components/nav/nav.component';
import { WorkoutSet } from '../../data/workout-set';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [ IonButton, IonIcon, IonButtons, IonHeader, IonToolbar, IonTitle, IonContent, IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonNote, DatePipe, IonToggle, NavComponent, IonInput],
})
export class HomePage {
  constructor() {
  }

  theme = inject(ThemeService)

  private workoutService = inject(WorkoutService)
  workouts = signal<Workout[]>([])

  async ionViewWillEnter() {
    this.workouts.set(await this.workoutService.getWorkouts())
  }

  async saveSet(set: WorkoutSet) {
    await this.workoutService.updateWorkoutSet(set)
  }

  async deleteWorkout(id: number) {
    await this.workoutService.deleteWorkout(id)
    this.workouts.update(list => list.filter(w => w.id !== id))
  }
}
