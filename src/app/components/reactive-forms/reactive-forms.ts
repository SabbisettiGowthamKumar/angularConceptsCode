import {
  AfterContentChecked,
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  Output,
  output,
  ViewChild,
  ViewChildren,
} from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactive-forms',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-forms.html',
  styleUrl: './reactive-forms.scss',
})
export class ReactiveForms implements AfterViewInit, AfterContentChecked {
  public simpleForm: FormGroup;
  public fb: FormBuilder = inject(FormBuilder);
  @Input() fromParent: string = '';
  @Output() sendMesg = new EventEmitter<string>();
  @ViewChild('email') email!: ElementRef;
  @ViewChildren('phone') phonesElements!: ElementRef;

  constructor() {
    this.simpleForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.pattern(
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
          ),
        ],
      ],
      phones: this.fb.array([this.fb.control('', Validators.required)]),
    });

    this.setDefaultValues();
  }

  ngAfterViewInit(): void {
    console.log('emailElement: ', this.email, '\n', 'phonesElements: ', this.phonesElements);
  }

  ngAfterContentChecked(): void {
    console.log(
      'AfterContentChecked-----',
      'emailElement: ',
      this.email,
      '\n',
      'phonesElements: ',
      this.phonesElements,
    );
  }

  public get phones(): FormArray {
    return this.simpleForm.get('phones') as FormArray;
  }

  public onSubmit() {
    console.log(this.simpleForm.value);
    this.simpleForm.reset();
  }

  public removePhone(index: number) {
    this.phones.removeAt(index);
    this.phones.updateValueAndValidity();
  }
  public addPhone() {
    this.phones.push(this.fb.control('', [Validators.required]));
  }
  public setDefaultValues() {
    this.simpleForm.get('email')?.setValue('sample@gmail.com');
    this.simpleForm.patchValue({ password: 'bh@V1vjj@' });
    //this.simpleForm.disable();
  }

  public sendmesg() {
    this.sendMesg.emit('button clicked in child');
  }
}
