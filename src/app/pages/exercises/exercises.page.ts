import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular';

@Component({
  selector: 'app-exercises',
  templateUrl: 'exercises.page.html',
  styleUrls: ['exercises.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
})
export class ExercisesPage {
  constructor() {}
}
