import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TemplateDrivenForm } from './components/template-driven-form/template-driven-form';
import { ReactiveForms } from './components/reactive-forms/reactive-forms';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TemplateDrivenForm, ReactiveForms],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angularConceptsCode');
}
