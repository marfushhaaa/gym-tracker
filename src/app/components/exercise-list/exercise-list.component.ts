import { Component, inject, signal, computed, effect } from '@angular/core';
import type { OnInit, WritableSignal } from '@angular/core';
import { IonLabel, IonList, IonItemGroup, IonItemDivider, IonItemSliding, IonItem, IonBadge, IonItemOptions, IonItemOption, IonIcon, IonInput, IonAccordion, IonAccordionGroup } from "@ionic/angular";


import type { Exercise } from '../../data/exercise';
import { ExerciseService } from '../../services/exercise.service';
import { NetworkService } from '../../services/network.service';

@Component({
  selector: 'app-exercise-list',
  templateUrl: './exercise-list.component.html',
  styleUrls: ['./exercise-list.component.scss'],
  imports: [IonAccordionGroup, IonAccordion, IonInput, IonIcon, IonItemOption, IonItemOptions, IonBadge, IonItem, IonItemSliding, IonItemDivider,  IonItemGroup, IonList, IonLabel, ],
})
export class ExerciseListComponent implements OnInit {

  exerciseService: ExerciseService = inject(ExerciseService)
  exercises: WritableSignal<Exercise[]> = signal([])
  private network = inject(NetworkService)

  constructor() {
    // reload when the network is present
    effect(() => {
      if (this.network.online()) {
        this.loadData()
      }
    })
  }

  categories = computed(() =>
    [...new Set(this.exercises().map(e => e.category))])

    ngOnInit(): void {
        this.loadData()
    }

    async ionViewWillEnter() {
        this.loadData()
    }

    async loadData(): Promise<void> {
        this.exercises.set(await this.exerciseService.getExercises());
    }

    getExercisesOfCategory(category: string): Exercise[] {
        let filteredExercises: Exercise[] = []
        if (this.exercises()) {
            filteredExercises = this.exercises()
                .filter(exercise => exercise.category == category)
        }
        return filteredExercises
    }




    
    // Not implemented, TODO.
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
