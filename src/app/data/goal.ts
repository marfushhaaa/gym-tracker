import type { GoalType } from './enums'

export class Goal {
  public id!: number
  public user_id!: number
  public type: GoalType = 'strength'
  public description: string | null = null
  public target_value: number | null = null
  public target_date: string | null = null
  public created_at: string = ''
}