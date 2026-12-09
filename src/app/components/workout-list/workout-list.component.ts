import { Component, OnInit, inject, signal } from '@angular/core'
import { FormsModule } from '@angular/forms'
import { IonItem, IonInput, IonSelect, IonSelectOption, IonCard, IonLabel, IonButton, IonToast } from '@ionic/angular'

import { WorkoutService } from '../../services/workout.service'
import { TrainingprogrammService } from '../../services/trainingprogramm.service'
import { TrainingProgram } from '../../data/training-program'
import { Workout } from '../../data/workout'
import { WorkoutSet } from '../../data/workout-set'

@Component({
  selector: 'app-workout-list',
  templateUrl: './workout-list.component.html',
  styleUrls: ['./workout-list.component.scss'],
  imports: [IonItem, IonToast, FormsModule, IonInput, IonSelect, IonSelectOption, IonCard, IonLabel, IonButton],
})
export class WorkoutListComponent implements OnInit {

  // workout is actual workout, program is only a reference for a workout
  private workoutService = inject(WorkoutService)
  private programService = inject(TrainingprogrammService)

  programs = signal<TrainingProgram[]>([])
  program = signal<TrainingProgram | null>(null)
  sets = signal<WorkoutSet[]>([]) // exercises in workout 

  name = ''
  toastMessage = ''
  toastOpen = false
  date = new Date().toISOString().slice(0, 10) 

  constructor() {}

  async ngOnInit() {
    this.programs.set(await this.programService.getPrograms())
  }

  selectProgram(program: TrainingProgram) {
    this.program.set(program)

    const sets: WorkoutSet[] = []
    for (const pe of program.program_exercise ?? []) {
      for (let i = 1; i <= pe.sets; i++) {
        const set = new WorkoutSet()
        set.exercise_id = pe.exercise_id
        set.exercise = pe.exercise
        set.set_number = i
        sets.push(set)
      }
    }
    this.sets.set(sets)
  }

  async save() {
    const program = this.program()
    if (!program) return

    try {
      const workout = await this.workoutService.createWorkout({
        user_id: program.user_id,
        program_id: program.id,
        date: this.date,
        description: this.name
      } as Workout)

      for (const set of this.sets()) {
        if (set.reps > 0) {
          await this.workoutService.createWorkoutSet({ ...set, workout_id: workout.id })
        }
      }

      this.program.set(null)
      this.sets.set([])
      this.name = ''
      this.toastMessage = 'Workout gespeichert ✅'
    } catch (e) {
      console.error(e)
      this.toastMessage = 'Speichern fehlgeschlagen ❌'
    }

    this.toastOpen = true
  }
}
