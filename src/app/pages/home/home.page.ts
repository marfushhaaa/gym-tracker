import { Component, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common'
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonIcon, IonButton, IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonNote } from '@ionic/angular';

import { addIcons } from 'ionicons';
import { personCircle } from 'ionicons/icons';

import { Workout } from '../../data/workout';
import { WorkoutService } from '../../services/workout.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [ IonButton, IonIcon, IonButtons, IonHeader, IonToolbar, IonTitle, IonContent, IonAccordionGroup, IonAccordion, IonItem, IonLabel, IonNote, DatePipe],
})
export class HomePage {
  constructor() {
    addIcons({ personCircle });
  }

  private workoutService = inject(WorkoutService)
  workouts = signal<Workout[]>([])

  async ionViewWillEnter() {
    this.workouts.set(await this.workoutService.getWorkouts())
  }
}
