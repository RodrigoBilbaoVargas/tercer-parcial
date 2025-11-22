import { Routes } from '@angular/router';

import { Inicio } from './inicio/inicio';
import { LineaTiempo } from './linea-tiempo/linea-tiempo';
import { Conclusiones } from './conclusiones/conclusiones';

export const routes: Routes = [
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: Inicio },
  { path: 'linea-tiempo', component: LineaTiempo },
  { path: 'conclusiones', component: Conclusiones }
];
