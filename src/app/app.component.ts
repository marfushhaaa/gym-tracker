import { Component, OnInit, inject, effect, signal } from '@angular/core';
import { IonApp, IonRouterOutlet, IonToast } from '@ionic/angular';

import { SupabaseService } from './services/supabase.service';
import { environment } from '../environments/environment';
import { ThemeService } from './services/theme.services';
import { NetworkService } from './services/network.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, IonToast],
})
export class AppComponent implements OnInit {

  toastMessage = signal('');
  toastOpen = signal(false);
  private firstRun = true;
  network = inject(NetworkService);

  private theme = inject(ThemeService)

  async ngOnInit() {
    await this.supabase.client.auth.signInWithPassword({
      email: environment.devEmail,
      password: environment.devPassword
    })
  }

  constructor(private supabase: SupabaseService) {
      effect(() => {
        const online = this.network.online()

        // beim App-Start keinen Toast zeigen
        if (this.firstRun) {
          this.firstRun = false
          return
        }

        this.toastMessage.set(online ? `Du bist wieder online mit ${this.network.type()}` : 'Du bist offline')
        this.toastOpen.set(true)
      })
    
  }
}
