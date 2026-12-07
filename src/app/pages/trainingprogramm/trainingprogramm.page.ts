import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-trainingprogramm',
  templateUrl: './trainingprogramm.page.html',
  styleUrls: ['./trainingprogramm.page.scss'],
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule],
})
export class TrainingprogrammPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}
