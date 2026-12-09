import { Component, OnInit, inject } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular';

import { SupabaseService } from './services/supabase.service';
import { environment } from '../environments/environment';
import { ThemeService } from './services/theme.services';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet],
})
export class AppComponent implements OnInit {
  constructor(private supabase: SupabaseService) {}

  private theme = inject(ThemeService)

  async ngOnInit() {
    await this.supabase.client.auth.signInWithPassword({
      email: environment.devEmail,
      password: environment.devPassword
    })
  }
}
