import { Component, inject, input, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { getPokemon, PokemonNotFoundError } from './api';
import { TeamService } from './team.service';

@Component({
  selector: 'app-pokemon-detail',
  imports: [RouterLink],
  template: `
    <a routerLink="/">Retour à la liste</a>
    @if (pokemon.isLoading()) {
      <p>Chargement…</p>
    } @else if (pokemon.error()) {
      @if (isNotFound()) {
        <p>Ce Pokémon n'existe pas.</p>
      } @else {
        <p>Impossible de charger ce Pokémon.</p>
      }
    } @else {
      @if (pokemon.value(); as p) {
        <h1 class="card-name">#{{ ('00' + p.id).slice(-3) }} {{ p.name }}</h1>
        <img [src]="p.image" [alt]="p.name" width="250" />
        <p>{{ p.description }}</p>
        <p>Types : {{ p.types.join(', ') }}</p>
        <p>Taille : {{ p.height }} m · Poids : {{ p.weight }} kg</p>
        <ul>
          @for (stat of p.stats; track stat.name) {
            <li>{{ stat.name }} : {{ stat.value }}</li>
          }
        </ul>
        @if (team.has(p.id)) {
          <button (click)="team.remove(p.id)">Retirer de l'équipe</button>
        } @else {
          <button [disabled]="team.isFull()" (click)="team.add(p)">
            @if (team.isFull()) {
              Équipe complète
            } @else {
              Ajouter à l'équipe
            }
          </button>
        }
      }
    }
  `,
})
export class PokemonDetailPage {
  name = input.required<string>();
  team = inject(TeamService);

  pokemon = resource({
    request: () => this.name(),
    loader: ({ request, abortSignal }) => getPokemon(request, abortSignal),
  });

  isNotFound() {
    return this.pokemon.error() instanceof PokemonNotFoundError;
  }
}
