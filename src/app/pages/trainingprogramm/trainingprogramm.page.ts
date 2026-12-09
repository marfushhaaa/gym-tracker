import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonTitle, IonToolbar } from '@ionic/angular';

import { TrainingprogramListComponent } from '../../components/trainingprogram-list/trainingprogram-list.component';

@Component({
  selector: 'app-trainingprogramm',
  templateUrl: './trainingprogramm.page.html',
  styleUrls: ['./trainingprogramm.page.scss'],
  imports: [TrainingprogramListComponent, IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule],
})
export class TrainingprogrammPage implements OnInit {
  constructor() {}

  ngOnInit() {}
}
