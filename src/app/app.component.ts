import { Component, OnInit } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';

import { SupabaseService } from './services/supabase.service';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent implements OnInit {
  constructor(private supabase: SupabaseService) {}

  async ngOnInit() {
    await this.supabase.client.auth.signInWithPassword({
      email: environment.devEmail,
      password: environment.devPassword
    })
  }
}
