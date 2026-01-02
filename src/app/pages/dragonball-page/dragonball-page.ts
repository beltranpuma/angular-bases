import { Component, signal } from '@angular/core';
interface  character {
  id:number;
  name:string;
  power:number;
}

@Component({
  selector: 'app-dragonball-page',
  imports: [],
  templateUrl: './dragonball-page.html',
  styleUrl: './dragonball-page.css',
})
export class DragonballPage {
  characters=signal<character[]>([
    { id: 1, name: 'Goku', power: 1500 },
    { id: 2, name: 'Vegeta', power: 1400 },
    { id: 3, name: 'Trunks', power: 1300 }, 
    { id: 4, name: 'Gohan', power: 1200 },
    { id: 5, name: 'Piccolo', power: 1100 },
    { id: 6, name: 'Krillin', power: 900 },
  ]);

}
