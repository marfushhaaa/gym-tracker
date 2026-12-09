import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular';

import { WorkoutListComponent } from '../../components/workout-list/workout-list.component';
import { NavComponent } from '../../components/nav/nav.component';


@Component({
  selector: 'app-workout',
  templateUrl: 'workout.page.html',
  styleUrls: ['workout.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, WorkoutListComponent, NavComponent],
})
export class WorkoutPage {
  constructor() {}
}
