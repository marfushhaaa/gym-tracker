import { WorkoutSet } from './workout-set'

export class Workout {
  public id!: number
  public user_id!: number
  public program_id: number | null = null
  public date: string = ''
  public description: string | null = null

  public workout_set?: WorkoutSet[]
  public training_program?: { title: string }
}