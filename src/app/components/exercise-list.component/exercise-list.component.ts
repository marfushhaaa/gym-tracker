import { Component, inject, signal } from '@angular/core';
import type { OnInit, WritableSignal } from '@angular/core';
import { IonLabel, IonList, IonItemGroup } from "@ionic/angular";


import type { Exercise } from '../../data/exercise';
import { Training } from '../../services/training.service';

@Component({
  selector: 'app-exercise-list',
  templateUrl: './exercise-list.component.html',
  styleUrls: ['./exercise-list.component.scss'],
  imports: [ IonItemGroup, IonList, IonLabel, ],
})
export class ExerciseListComponent implements OnInit {
  constructor() {}

  trainingServise: Training = inject(Training)
  exercises: WritableSignal<Exercise[]> = signal([])

  ngOnInit(): void {
        this.loadData()
    }

    async loadData(): Promise<void> {
        this.trainingServise.getExercises()
            .then(data => {
                this.exercises.set(data)
            })
    }
}
