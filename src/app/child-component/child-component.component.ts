import { Component, computed, contentChild, effect, ElementRef, viewChild } from '@angular/core';
import { AppComponent } from '../app.component';

@Component({
  selector: 'app-child-component',
  imports: [],
  templateUrl: './child-component.component.html',
  styleUrl: './child-component.component.css',
  host: {
    '(click)': 'onClick()'
  }
})
export class ChildComponentComponent {
  getOwnChildValue = viewChild<ElementRef<HTMLParagraphElement>>('child')
  getChildValue = contentChild<ElementRef<HTMLParagraphElement>>('child')

  getAgeValue = contentChild<ElementRef<HTMLInputElement>>('age')
  ageVal = this.getAgeValue()?.nativeElement.value

  maxAge = 100
  
  remainingAge = computed(() => this.maxAge - Number(this.ageVal))

  onClick() {
    // console.log(this.getOwnChildValue()?.nativeElement.textContent);
    // console.log(this.getChildValue()?.nativeElement.textContent);
    // console.log(this.remainingAge());
  }

}
