import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-hero-page',
  imports: [UpperCasePipe],
  templateUrl: './hero-page.html',
  styleUrl: './hero-page.css',
})
export class HeroPage {
  name=signal('Ironman');
  age=signal(45);
  heroDescriptions=computed(()=>{
    return `${this.name()} - ${this.age()}`;
  })
  getHeroDescription():string{
    return `${this.name()} - ${this.age()}`;
  }
  changeHero(){
    this.name.set('Spiderman');
    this.age.set(22);
  }
  resetForm(){
    this.name.set('Ironman');
    this.age.set(45);
  }
  changeAge(){
    this.age.set(60);
  }
  capitalizadoName=computed(()=>{
    const name = this.name();
    return name.toUpperCase();
  });
}