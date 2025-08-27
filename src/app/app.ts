import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductList } from './product-list/product-list';
import { Copyright } from "./copyright";
import { APP_SETTINGS, appSettings } from './app.settings';
import { Observable } from 'rxjs';
import { KeyLoggerComponent } from './key-logger-component/key-logger-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductList, Copyright, KeyLoggerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [
    { provide: APP_SETTINGS, useValue: appSettings }
  ]
})
export class App {
  title = ''
  description = 'Hello world';
  settings = inject(APP_SETTINGS)
  title$ = new Observable(observer => {
    setInterval(() => {
      observer.next(`${this.settings.title} ${new Date()} value here`);
    }, 2000)
  })

  private setTitle = (value: string) => {
    this.title = value
    console.log(`TITLE ${this.title}`)
  }

  constructor() {
    this.title$.subscribe(update => this.setTitle(update as string))
  }
}
