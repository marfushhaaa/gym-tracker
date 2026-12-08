import { ProgramExercise } from "./program-exercise"

export class TrainingProgram {
  public id!: number
  public user_id!: number
  public title: string = ''
  public description: string | null = null
  public created_at: string = ''

  public program_exercise?: ProgramExercise[]
}