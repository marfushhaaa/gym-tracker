import { Component, OnInit, inject, signal, effect } from '@angular/core'
import { FormsModule } from '@angular/forms'
import {
  IonItem, IonInput, IonSelect, IonSelectOption, IonLabel, IonButton,
  IonAccordionGroup, IonAccordion, IonToast, IonCard } from '@ionic/angular'

import { WorkoutService } from '../../services/workout.service'
import { TrainingprogrammService } from '../../services/trainingprogramm.service'
import { TrainingProgram } from '../../data/training-program'
import { Workout } from '../../data/workout'
import { WorkoutSet } from '../../data/workout-set'
import { NetworkService } from '../../services/network.service'

@Component({
  selector: 'app-workout-list',
  templateUrl: './workout-list.component.html',
  styleUrl: './workout-list.component.scss',
  standalone: true,
  imports: [IonCard, 
    FormsModule, IonItem, IonInput, IonSelect, IonSelectOption, IonLabel,
    IonButton, IonAccordionGroup, IonAccordion, IonToast
  ]
})
export class WorkoutListComponent implements OnInit {
  private workoutService = inject(WorkoutService)
  private programService = inject(TrainingprogrammService)

  programs = signal<TrainingProgram[]>([])
  program = signal<TrainingProgram | null>(null)

  private network = inject(NetworkService)

  // workout sets for each exercise
  groups = signal<{ name: string, sets: WorkoutSet[] }[]>([])

  name = ''
  date = new Date().toISOString().slice(0, 10)
  toastMessage = ''
  toastOpen = false


  constructor() {
    // reload if online
    effect(() => {
      if (this.network.online()) {
        this.loadData()
      }
    })
  }

  async loadData() {
    this.programs.set(await this.programService.getPrograms())
  }
  async ngOnInit() {
    this.loadData();
  }

  // Rückmeldung beim Tippen
  validate(event: Event) {
    const el = event.target as any   // das <ion-input>-Element
    const value = Number(el.value)
    const empty = el.value === '' || el.value == null
    const valid = empty || (value >= Number(el.min) && value <= Number(el.max))

    el.classList.add('ion-touched')
    el.classList.toggle('ion-valid', valid)
    el.classList.toggle('ion-invalid', !valid)
  }

  // Prüfung vor dem Speichern
  private isValid(set: WorkoutSet): boolean {
    const reps = Number(set.reps ?? 0)
    const weight = Number(set.weight ?? 0)
    return reps >= 0 && reps <= 50 && weight >= 0 && weight <= 120
  }
 
  selectProgram(program: TrainingProgram) {
    this.program.set(program)

    const groups = []
    for (const pe of program.program_exercise ?? []) {
      const sets: WorkoutSet[] = []
      for (let i = 1; i <= pe.sets; i++) {
        const set = new WorkoutSet()
        set.exercise_id = pe.exercise_id
        set.set_number = i
        sets.push(set)
      }
      groups.push({ name: pe.exercise?.name ?? '', sets })
    }
    this.groups.set(groups)
  }

  async save() {
    const program = this.program()
    if (!program) return

    const allSets = this.groups().flatMap(g => g.sets)
      if (!allSets.every(set => this.isValid(set))) {
        this.toastMessage = 'Bitte gültige Werte eingeben ❌'
        this.toastOpen = true
        return
    }
    try {
      const workout = await this.workoutService.createWorkout({
        user_id: program.user_id,
        program_id: program.id,
        date: this.date,
        description: this.name
      } as Workout)

      for (const group of this.groups()) {
        for (const set of group.sets) {
          if (set.reps > 0) {
            await this.workoutService.createWorkoutSet({ ...set, workout_id: workout.id })
          }
        }
      }

      this.program.set(null)
      this.groups.set([])
      this.name = ''
      this.toastMessage = 'Workout gespeichert ✅'
    } catch (e) {
      console.error(e)
      this.toastMessage = 'Speichern fehlgeschlagen ❌'
    }

    this.toastOpen = true
  }
}