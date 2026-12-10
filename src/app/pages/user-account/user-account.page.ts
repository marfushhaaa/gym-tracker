import { Component, OnInit, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon } from '@ionic/angular';

import { Camera, MediaTypeSelection } from '@capacitor/camera'
import { Preferences } from '@capacitor/preferences'
import { addIcons } from 'ionicons'
import { camera } from 'ionicons/icons'

interface Photo {
  date: string
  dataUrl: string
}


@Component({
  selector: 'app-user-account',
  templateUrl: './user-account.page.html',
  styleUrls: ['./user-account.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonIcon, CommonModule, FormsModule],
})
export class UserAccountPage implements OnInit {
  photos = signal<Photo[]>([])

  constructor() {
    addIcons({ camera })
  }

  // load locally-saved photos
  async ngOnInit() {
    const { value } = await Preferences.get({ key: 'photos' })
    if (value) this.photos.set(JSON.parse(value))
  }

  // take a photo and save
  async takePhoto() {
    const photo = await Camera.takePhoto({
      quality: 80,
      includeMetadata: true
    })


    this.photos.update(list => [
      { date: new Date().toISOString(), dataUrl: photo.webPath! },
      ...list
    ])

    await Preferences.set({ key: 'photos', value: JSON.stringify(this.photos()) })
  }

}
