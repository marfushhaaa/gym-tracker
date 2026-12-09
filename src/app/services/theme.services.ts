import { Injectable } from '@angular/core'

@Injectable({ providedIn: 'root' })
export class ThemeService {
  dark = localStorage.getItem('dark') === 'true'

  constructor() {
    this.apply()
  }

  toggle() {
    this.dark = !this.dark
    localStorage.setItem('dark', String(this.dark))
    this.apply()
  }

  private apply() {
    document.documentElement.classList.toggle('ion-palette-dark', this.dark)
  }
}