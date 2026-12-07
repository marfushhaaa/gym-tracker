import type { ExerciseCategory } from './enums'

export class Exercise {
  public id!: number
  public name: string = ''
  public description: string | null = null
  public category: ExerciseCategory = 'full_body'
  public is_unilateral: boolean = false
  public created_at: string = ''
}