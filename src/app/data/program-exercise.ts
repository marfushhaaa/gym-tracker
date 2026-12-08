// program-exercise.ts
import { Exercise } from './exercise'

export class ProgramExercise {
  public id!: number
  public program_id!: number
  public exercise_id!: number
  public position: number = 0
  public sets: number = 3
  public reps_min: number | null = null
  public reps_max: number | null = null

  
  public exercise?: Exercise
}