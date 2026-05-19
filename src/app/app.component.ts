import { Component, effect, ElementRef, linkedSignal, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChildComponentComponent } from './child-component/child-component.component';

@Component({
  selector: 'app-root',
  imports: [FormsModule, ChildComponentComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  nameInputElement = viewChild<ElementRef<HTMLInputElement>>('input')

  constructor() {
    effect(() => {
      console.log("focus is on name input");
      return this.nameInputElement()?.nativeElement.focus()
    })
  }

  isDataShow = signal(false)

  nameInput = signal('')
  ageInput = signal<number | null>(null)

  remainingAge = linkedSignal({
    source: this.ageInput,
    computation: () => 100 - this.ageInput()!
  })

  name = signal('')
  age = signal<number | null>(null)


  // inputFields = viewChildren<ElementRef<HTMLInputElement>>('input')

  // getValues: any

  // constructor() {
  //   effect(() => {
  //     this.inputFields().forEach(element => {
  //       console.log(element.nativeElement.value);
  //     });
  //   })
  // }

  onSubmit() {
    // const shippingOptions = signal(['Air', 'Ground', 'Sea']);
    // const selectedOption = linkedSignal(() => shippingOptions()[0]);

    // console.log(selectedOption()); // 'Air'

    // selectedOption.set(shippingOptions()[1]);
    // console.log(selectedOption()); // 'Ground'

    // shippingOptions.set(['Will Call', 'Email', 'Postal service']);
    // console.log(selectedOption()); // 'Will Call'
    
    this.name.set(this.nameInput())
    this.age.set(this.ageInput())

    this.nameInput.set('')
    this.ageInput.set(null)
    // this.remainingAge.set(0)

    this.isDataShow.set(true)

  }

  inputIsValid() {
    return ( this.nameInput() !== "" && this.ageInput() !== null )
  }

}