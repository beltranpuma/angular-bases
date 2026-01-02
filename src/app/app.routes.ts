import { Routes } from '@angular/router';
import { Couter } from './pages/couter/couter';
import { HeroPage } from './pages/hero-page/hero-page';
import { DragonballPage } from './pages/dragonball-page/dragonball-page';

export const routes: Routes = [
    {path:'', component: Couter},
    {path:'hero', component:HeroPage},
    {path:'dragonball', component:DragonballPage},
    {path:'**', redirectTo:''}

];
