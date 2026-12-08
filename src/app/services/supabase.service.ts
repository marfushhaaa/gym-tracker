import { inject, Injectable } from "@angular/core";
import { LoadingController } from "@ionic/angular";
import { createClient } from "@supabase/supabase-js";
import type { SupabaseClient } from "@supabase/supabase-js";

import { environment } from "../../environments/environment";


@Injectable({
  providedIn: 'root'
})

export class SupabaseService {

  public client: SupabaseClient = createClient(environment.supabaseUrl, environment.supabaseKey)

  loadingCtrl: LoadingController = inject(LoadingController)

  createLoader() : any {
    return this.loadingCtrl.create()
  }
}
