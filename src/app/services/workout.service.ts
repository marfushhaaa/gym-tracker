
import { Injectable } from "@angular/core";

import { SupabaseService } from './supabase.service';
import { Workout } from "../data/workout";
import { WorkoutSet } from "../data/workout-set";


@Injectable({
  providedIn: 'root'
})

// workout + workout-set
// TODO: CRUD Delete
export class WorkoutService {
   constructor(private supabase: SupabaseService) {}


   // workout
   async getWorkoutWithSets(workoutId: number) {
      const { data, error } = await this.supabase.client
         .from('workout')
         .select('*, workout_set(*, exercise(*))')
         .eq('id', workoutId)
         .single()

      if (error) throw error
      return data
   }

   async getWorkouts() : Promise <any> {
      const { data, error } = await this.supabase.client
         .from('workout')
         .select('*, training_program(title), workout_set(*, exercise(*))')
         .order('date', { ascending: false })
         .order('exercise_id', { referencedTable: 'workout_set' })
         .order('set_number', { referencedTable: 'workout_set' })

      if (error) throw error
      return data
   }

   async createWorkout(workout : Workout) : Promise<any>{
      const {data, error} = await this.supabase.client
      .from('workout')
      .insert({
         user_id: workout.user_id,
         program_id: workout.program_id,
         description: workout.description || null,
         date: workout.date
      })
      .select('*')
      .single();

      if (error) throw error
      return data
   }

   async updateWorkout (workout: Workout) : Promise<any> {
      const {data, error} = await this.supabase.client
      .from('workout')
      .update({
         user_id: workout.user_id,
         program_id: workout.program_id,
         description: workout.description || null,
         date: workout.date
      })
      .eq('id', workout.id)
      .select()
      .single()

      if (error) throw error
      return data
   }

   async deleteWorkout(id: number): Promise<void> {
      const { error } = await this.supabase.client
         .from('workout')
         .delete()
         .eq('id', id)

      if (error) throw error
   }

   // workout-set
   async createWorkoutSet(workoutSet : WorkoutSet) : Promise<any>{
      const {data, error} = await this.supabase.client
      .from('workout_set')
      .insert({
         workout_id: workoutSet.workout_id,
         exercise_id: workoutSet.exercise_id,
         set_number: workoutSet.set_number,
         weight: workoutSet.weight,
         reps: workoutSet.reps
      })
      .select('*')
      .single();

      if (error) throw error
      return data
   }

   async updateWorkoutSet(workoutSet : WorkoutSet) : Promise<any>{
      const {data, error} = await this.supabase.client
      .from('workout_set')
      .update(
         {
         workout_id: workoutSet.workout_id,
         exercise_id: workoutSet.exercise_id,
         set_number: workoutSet.set_number,
         weight: workoutSet.weight,
         reps: workoutSet.reps
      }
      )
      .eq('id', workoutSet.id)
      .select()
      .single();

      if (error) throw error
      return data
   }
}
