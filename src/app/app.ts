import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TemplateDrivenForm } from './components/template-driven-form/template-driven-form';
import { ReactiveForms } from './components/reactive-forms/reactive-forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TemplateDrivenForm, ReactiveForms, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('angularConceptsCode');
  public ParentMesg: string = 'mesg from parent';

  fromChild(eventdata: string) {
    console.log('eventdata: ', eventdata);
  }
}
