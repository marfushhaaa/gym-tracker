import { inject, Injectable } from "@angular/core";
import { LoadingController } from "@ionic/angular";
import { createClient } from "@supabase/supabase-js";
import type { SupabaseClient } from "@supabase/supabase-js";

import { environment } from "../../environments/environment";


@Injectable({
  providedIn: 'root'
})

export class SupabaseService {

  private supabase: SupabaseClient

  loadingCtrl: LoadingController = inject(LoadingController)

  constructor () {
    this.supabase = createClient(environment.supabaseUrl, environment.supabaseKey)
  }

  createLoader() : any {
    return this.loadingCtrl.create()
  }

  /*async getCategories () : Promise <any> {
    const { data } = await this.supabase
      .from(CATEGORIES_TABLE)
      .select('*')
      .order('name')

    return data || []
  }

  async getFood (id: number) : Promise<any> {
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
  }
*/
}
