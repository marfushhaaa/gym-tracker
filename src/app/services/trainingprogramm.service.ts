
import { Injectable } from "@angular/core";

import { SupabaseService } from './supabase.service';
import { TrainingProgram } from "../data/training-program";
import { ProgramExercise } from "../data/program-exercise";

import { Preferences } from '@capacitor/preferences';



@Injectable({
  providedIn: 'root'
})

// programm + programm-exercise
// TODO: CRUD Delete
export class TrainingprogrammService {
   constructor(private supabase: SupabaseService) {}


   // program
   async getProgramWithExercises(programId: number) {
      const { data, error } = await this.supabase.client
         .from('training_program')
         .select('*, program_exercise(*, exercise(*))')
         .eq('id', programId)
         .single()

      if (error) throw error
      return data
   }

   async getPrograms() : Promise <any> {
      try {
         const { data, error } = await this.supabase.client
         .from('training_program')
         .select('*, program_exercise(*, exercise(*))')
         .order('title')

         if (error) throw error

         // create local copy
         await Preferences.set({
            key: 'programms',
            value: JSON.stringify(data),
         });
         console.log('create a copy');
         return data
      } catch (e) {

         console.log('load copy');
         // if an error occures, load the last copy
         const { value } = await Preferences.get({ key: 'programms' });
         if (value) return JSON.parse(value);
         throw e;
      } 
   }

   async createTrainingprogramm(program : TrainingProgram) : Promise<any>{
      const {data} = await this.supabase.client
      .from('training_program')
      .insert({
         user_id: program.user_id,
         title: program.title,
         description: program.description || null,
      })
      .select('*')
      .single();

      return data
   }

   async updateTrainingprogramm (program: TrainingProgram) : Promise<any> {
      const {data} = await this.supabase.client
      .from('training_program')
      .update({
         user_id: program.user_id,
         title: program.title,
         description: program.description || null,
      })
      .eq('id', program.id)
      .select()
      .single()

      return data
   }


   // program-exercises
   async createProgramExercise(pExercise : ProgramExercise) : Promise<any>{
      const {data} = await this.supabase.client
      .from('program_exercise')
      .insert({
         program_id: pExercise.program_id,
         exercise_id: pExercise.exercise_id,
         position: pExercise.position,
         sets: pExercise.sets,
         reps_min: pExercise.reps_min,
         reps_max: pExercise.reps_max
      })
      .select('*')
      .single();

      return data
   }

   async updateProgramExercise(pExercise : ProgramExercise) : Promise<any>{
      const {data} = await this.supabase.client
      .from('program_exercise')
      .update(
         {
         program_id: pExercise.program_id,
         exercise_id: pExercise.exercise_id,
         position: pExercise.position,
         sets: pExercise.sets,
         reps_min: pExercise.reps_min,
         reps_max: pExercise.reps_max
      }
      )
      .eq('id', pExercise.id)
      .select()
      .single();

      return data
   }
}
