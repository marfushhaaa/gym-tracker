export class Workout {
  public id!: number
  public user_id!: number
  public program_id: number | null = null
  public date: string = ''
  public description: string | null = null
}