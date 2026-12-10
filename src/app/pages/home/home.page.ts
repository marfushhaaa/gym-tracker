import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common'
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonIcon, IonButton, IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonNote, IonToggle, IonInput, IonToast } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

import { ThemeService } from '../../services/theme.services';

import { Workout } from '../../data/workout';
import { WorkoutService } from '../../services/workout.service';
import { NavComponent } from '../../components/nav/nav.component';
import { WorkoutSet } from '../../data/workout-set';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonToast,  IonButton, IonIcon, IonButtons, IonHeader, IonToolbar, IonTitle, IonContent, IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonNote, DatePipe, IonToggle, NavComponent, FormsModule, IonInput],
})
export class HomePage {
  constructor() {
  }

  theme = inject(ThemeService)
  toastMessage = ''
  toastOpen = false

  private workoutService = inject(WorkoutService)
  workouts = signal<Workout[]>([])

  // Prüfung vor dem Speichern
  private isValid(set: WorkoutSet): boolean {
    const reps = Number(set.reps ?? 0)
    const weight = Number(set.weight ?? 0)
    return reps >= 0 && reps <= 50 && weight >= 0 && weight <= 120
  }


  async ionViewWillEnter() {
    this.workouts.set(await this.workoutService.getWorkouts())
  }

  async saveSet(set: WorkoutSet) {
    if (!this.isValid(set)) {
      this.toastMessage = 'Bitte gültige Werte eingeben ❌'
      this.toastOpen = true
      return
    }
    try {
      await this.workoutService.updateWorkoutSet(set)
      this.toastMessage = 'Satz gespeichert ✅'
    } catch (e) {
      console.error(e)
      this.toastMessage = 'Speichern fehlgeschlagen ❌'
    }
    this.toastOpen = true
  }


  async deleteWorkout(id: number) {
    try {
      await this.workoutService.deleteWorkout(id)
      this.workouts.update(list => list.filter(w => w.id !== id))
      this.toastMessage = 'Workout gelöscht ✅'
    } catch (e) {
      console.error(e)
      this.toastMessage = 'Löschen fehlgeschlagen ❌'
    }
    this.toastOpen = true
  }
}
