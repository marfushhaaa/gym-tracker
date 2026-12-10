import { Component, OnInit } from '@angular/core';
import { IonButtons, IonButton, IonIcon } from "@ionic/angular";

import { RouterLink } from "@angular/router";

import { addIcons } from 'ionicons';
import { personCircle } from 'ionicons/icons';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss'],
  imports: [IonIcon, IonButton, IonButtons, RouterLink],
})
export class NavComponent implements OnInit {
  constructor() {
    addIcons({ personCircle });
  }

  ngOnInit() {}
}
