import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TeamService } from './team.service';

@Component({
  selector: 'app-team',
  imports: [RouterLink],
  template: `
    <h1>Mon équipe</h1>
    @if (team.team().length === 0) {
      <p>Votre équipe est vide.</p>
    } @else {
      <div class="grid">
        @for (pokemon of team.team(); track pokemon.id) {
          <div class="card">
            <a [routerLink]="['/pokemon', pokemon.name]">
              <img [src]="pokemon.image" [alt]="pokemon.name" />
            </a>
            <span class="card-number"
              >#{{ ('00' + pokemon.id).slice(-3) }}</span
            >
            <h2 class="card-name">{{ pokemon.name }}</h2>
            <button (click)="team.remove(pokemon.id)">Retirer</button>
          </div>
        }
      </div>
    }
  `,
})
export class TeamPage {
  team = inject(TeamService);
}
