import { Component, inject, signal, computed } from '@angular/core';
import type { OnInit, WritableSignal } from '@angular/core';
import { IonLabel, IonList, IonItemGroup, IonItemDivider, IonItemSliding, IonItem, IonBadge, IonItemOptions, IonItemOption, IonIcon } from "@ionic/angular";


import type { Exercise } from '../../data/exercise';
import { Training } from '../../services/training.service';

@Component({
  selector: 'app-exercise-list',
  templateUrl: './exercise-list.component.html',
  styleUrls: ['./exercise-list.component.scss'],
  imports: [IonIcon, IonItemOption, IonItemOptions, IonBadge, IonItem, IonItemSliding, IonItemDivider,  IonItemGroup, IonList, IonLabel, ],
})
export class ExerciseListComponent implements OnInit {
  constructor() {}

  trainingServise: Training = inject(Training)
  exercises: WritableSignal<Exercise[]> = signal([])
  categories = computed(() =>
    [...new Set(this.exercises().map(e => e.category))])

    ngOnInit(): void {
        this.loadData()
    }

    async loadData(): Promise<void> {
        this.trainingServise.getExercises()
            .then(data => {
                this.exercises.set(data)
            })
    }

    getExercisesOfCategory(category: string): Exercise[] {
        let filteredExercises: Exercise[] = []
        if (this.exercises()) {
            filteredExercises = this.exercises()
                .filter(exercise => exercise.category == category)
        }
        return filteredExercises
    }
    
}
