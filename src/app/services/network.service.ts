import { Injectable, signal } from '@angular/core';
import { Network } from '@capacitor/network';


@Injectable({ providedIn: 'root' })
export class NetworkService {

   online = signal(true)
   type = signal('unknown') 

   constructor() {
      Network.getStatus().then(status => {
         this.online.set(status.connected)
         this.type.set(status.connectionType)
      })
      
      Network.addListener('networkStatusChange', status => {
         console.log('Network status changed', status);

         this.online.set(status.connected);
         this.type.set(status.connectionType);
      });
   }
}
