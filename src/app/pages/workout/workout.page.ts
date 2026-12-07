import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular';


@Component({
  selector: 'app-workout',
  templateUrl: 'workout.page.html',
  styleUrls: ['workout.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
})
export class WorkoutPage {
  constructor() {}
}
