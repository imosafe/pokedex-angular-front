import { Routes } from '@angular/router';
import { NotFoundPage } from './not-found.page';
import { PokemonDetailPage } from './pokemon-detail.page';
import { HomePage } from './home.page';
import { TeamPage } from './team.page';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'pokemon/:name', component: PokemonDetailPage },
  { path: 'equipe', component: TeamPage },
  { path: '**', component: NotFoundPage },
];
