export class WorkoutSet {
  public id!: number
  public workout_id!: number
  public exercise_id!: number
  public set_number: number = 1
  public weight: number | null = null // null = Körpergewicht
  public reps: number = 0
}