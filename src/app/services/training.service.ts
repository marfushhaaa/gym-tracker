
import { Injectable } from "@angular/core";

import type { SupabaseService } from './supabase.service';


@Injectable({
  providedIn: 'root'
})

export class Training {

  constructor(private supabase: SupabaseService) {}

   async getExercises () : Promise <any> {
      const { data } = await this.supabase.client
      .from('exercise')
      .select('*')
      .order('name')

      return data || []
   }

  /*async getFood (id: number) : Promise<any> {
    const { data } = await this.supabase
      .from(FOOD_TABLE)
      .select('*')
      .eq('id', id)
      .single()

    return data || {}
  }

  async getFoods () : Promise<any> {
    const { data } = await this.supabase
      .from(FOOD_TABLE)
      .select('*')
      .order('name')

    return data || []
  }

  async updateFood (food: Food) : Promise<any> {
    const {data} = await this.supabase
      .from(FOOD_TABLE)
      .update(food)
      .eq('id', food.id)
      .select()

    return data
  }

  async createFood(food : Food) : Promise<any>{

    const {data} = await this.supabase
      .from(FOOD_TABLE)
      .insert({
        name: food.name,
        category: food.category,
        score: food.score
      })
      .select('*')
      .single();

    return data
  }

  async deleteFood (food: Food) : Promise<any> {
    const {data} = await this.supabase
      .from(FOOD_TABLE)
      .delete()
      .eq('id', food.id)
      .select()

    return data
  }*/

}
