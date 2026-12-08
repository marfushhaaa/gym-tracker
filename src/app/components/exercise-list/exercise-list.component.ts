import { Component, inject, signal, computed } from '@angular/core';
import type { OnInit, WritableSignal } from '@angular/core';
import { IonLabel, IonList, IonItemGroup, IonItemDivider, IonItemSliding, IonItem, IonBadge, IonItemOptions, IonItemOption, IonIcon } from "@ionic/angular";


import type { Exercise } from '../../data/exercise';
import { ExerciseService } from '../../services/exercise.service';

@Component({
  selector: 'app-exercise-list',
  templateUrl: './exercise-list.component.html',
  styleUrls: ['./exercise-list.component.scss'],
  imports: [IonIcon, IonItemOption, IonItemOptions, IonBadge, IonItem, IonItemSliding, IonItemDivider,  IonItemGroup, IonList, IonLabel, ],
})
export class ExerciseListComponent implements OnInit {
  constructor() {}

  exerciseService: ExerciseService = inject(ExerciseService)
  exercises: WritableSignal<Exercise[]> = signal([])


  categories = computed(() =>
    [...new Set(this.exercises().map(e => e.category))])

    ngOnInit(): void {
        this.loadData()
    }

    async loadData(): Promise<void> {
        this.exerciseService.getExercises()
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

    async create(exercise: Exercise) {
        const created = await this.exerciseService.createExercise(exercise)
        this.exercises.update(list => [...list, created])
    }

    async update(exercise: Exercise) {
        const updated = await this.exerciseService.updateExercise(exercise)
        this.exercises.update(list => list.map(e => e.id === updated.id ? updated : e))
    }

    async delete(exercise: Exercise) {
        await this.exerciseService.deleteExercise(exercise)
        this.exercises.update(list => list.filter(e => e.id !== exercise.id))
    }
}
