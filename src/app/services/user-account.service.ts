


import { Injectable } from "@angular/core";

import { SupabaseService } from './supabase.service';
import { ProgressPhoto } from "../data/progress-photo";

import { Preferences } from '@capacitor/preferences';
import { Network } from '@capacitor/network'


@Injectable({
  providedIn: 'root'
})

export class UserAccountService {
   constructor(private supabase: SupabaseService) {}


   // progress photos
   async getPhoto(id: number) {
      const { data, error } = await this.supabase.client
         .from('progress_photo')
         .select('*')
         .eq('id', id)
         .single()

      if (error) throw error
      return data
   }

   async getPhotos() : Promise <any> {
      const { connected } = await Network.getStatus()

      // if offline, then load offline copy
      if (!connected) {
         return this.loadLocal('photos')
      }

      const { data, error } = await this.supabase.client
         .from('progress_photo')
         .select('*')
         .order('date', { ascending: false })

      if (error) return this.loadLocal('photos')

      await Preferences.set({ key: 'photos', value: JSON.stringify(data)})
   }

   private async loadLocal(key: string) {
      const { value } = await Preferences.get({ key })
      return value ? JSON.parse(value) : []
   }

   async addPhoto(progress_photo : ProgressPhoto) : Promise<any>{
      const {data, error} = await this.supabase.client
      .from('progress_photo')
      .insert({
         user_id: progress_photo.user_id,
         file_path: progress_photo.file_path,
         note: progress_photo.note || null,
         date: progress_photo.date
      })
      .select('*')
      .single();

      if (error) throw error
      return data
   }

   async deletePhoto(id: number): Promise<void> {
      const { error } = await this.supabase.client
         .from('progress_photo')
         .delete()
         .eq('id', id)

      if (error) throw error
   }
}