import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular';

import { ExerciseListComponent } from '../../components/exercise-list.component/exercise-list.component';

@Component({
  selector: 'app-exercises',
  templateUrl: 'exercises.page.html',
  styleUrls: ['exercises.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, ExerciseListComponent],
})
export class ExercisesPage {
  constructor() {}
}
