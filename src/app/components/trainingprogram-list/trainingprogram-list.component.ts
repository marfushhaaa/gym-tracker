import { Component, OnInit, signal, WritableSignal, inject, effect } from '@angular/core';

import { ProgramExercise } from '../../data/program-exercise';
import { TrainingProgram } from '../../data/training-program';
import { TrainingprogrammService } from '../../services/trainingprogramm.service';
import { IonItemDivider, IonItem, IonItemGroup, IonLabel, IonItemSliding, IonList } from "@ionic/angular";

import { NetworkService } from '../../services/network.service';

@Component({
  selector: 'app-trainingprogram-list',
  templateUrl: './trainingprogram-list.component.html',
  styleUrls: ['./trainingprogram-list.component.scss'],
  imports: [IonList, IonItemSliding, IonLabel, IonItemGroup, IonItem, IonItemDivider, ],
})
export class TrainingprogramListComponent implements OnInit {

  trainingProgrammService: TrainingprogrammService = inject(TrainingprogrammService)
  trainingProgramm: WritableSignal<TrainingProgram[]> = signal([])

  network = inject(NetworkService);
    toastMessage = ''
    toastOpen = false


    ngOnInit(): void {
        this.loadData()
    }
    constructor() {
    // reload when the network is present
    effect(() => {
        if (this.network.online()) {
            this.loadData()
            }
        })
    }

    async ionViewWillEnter() {
        this.loadData()
    }

    async loadData(): Promise<void> {
        this.trainingProgramm.set(await this.trainingProgrammService.getPrograms());
    }

    async getProgramWithExercises(programId: number) {
        const pe = await this.trainingProgrammService.getProgramWithExercises(programId)
        this.trainingProgramm.set(pe);
    }

    // Not implemented, TODO
    /*async create(exercise: Exercise) {
        const created = await this.trainingProgrammService.createExercise(exercise)
        this.exercises.update(list => [...list, created])
    }

    async update(exercise: Exercise) {
        const updated = await this.trainingProgrammService.updateExercise(exercise)
        this.exercises.update(list => list.map(e => e.id === updated.id ? updated : e))
    }*/
}
