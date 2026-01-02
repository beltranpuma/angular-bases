import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-couter',
  imports: [],
  templateUrl: './couter.html',
  styleUrl: './couter.css',
})
export class Couter {
  couter=10;
  couterSignal = signal(10);
  incrementValue(value:number){
    this.couter += value;
    this.couterSignal.update( current => current + value );
  }
  decrementValue(value:number){
    this.couter -= value;
    this.couterSignal.update( current => current - value );
  }
  resetValue(value:number){
    this.couter = value;
    this.couterSignal.set(value);
  }
}
