
import { Injectable } from "@angular/core";

import { SupabaseService } from './supabase.service';
import { Exercise } from "../data/exercise";


@Injectable({
  providedIn: 'root'
})

export class Training {

  constructor(private supabase: SupabaseService) {}


  /**
   * Load all Exercises
   * @returns list of all exercises
   */
  async getExercises () : Promise <any> {
    const { data } = await this.supabase.client
    .from('exercise')
    .select('*')
    .order('name')

    return data || []
  }

  /**
   * Loads one exercise
   * @param id exercise id
   * @returns one specific exercise
   */
  async getExercise (id: number) : Promise <any> {
    const { data } = await this.supabase.client
      .from('exercise')
      .select('*')
      .eq('id', id)
      .single()

    return data || {}
  }

  async createExercise(exercise : Exercise) : Promise<any>{
    const {data} = await this.supabase.client
      .from('exercise')
      .insert({
        name: exercise.name,
        category: exercise.category,
        description: exercise.description || '',
        is_unilateral: exercise.is_unilateral || false,
        created_at: exercise.created_at
      })
      .select('*')
      .single();

    return data
  }

  async updateExercise (exercise: Exercise) : Promise<any> {
    const {data} = await this.supabase.client
      .from('exercise')
      .update(exercise)
      .eq('id', exercise.id)
      .select()

    return data
  }

  async deleteExercise (exercise: Exercise) : Promise<any> {
    const {data} = await this.supabase.client
      .from('exercise')
      .delete()
      .eq('id', exercise.id)
      .select()

    return data
  }
}
