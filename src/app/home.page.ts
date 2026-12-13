import { Component, resource } from '@angular/core';
import { RouterLink } from '@angular/router';
import { getPokemonList } from './api';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    @if (pokemons.isLoading()) {
      <p>Chargement…</p>
    } @else if (pokemons.error()) {
      <p>Impossible de charger les Pokémon.</p>
    } @else {
      <div class="grid">
        @for (pokemon of pokemons.value(); track pokemon.id) {
          <a class="card" [routerLink]="['/pokemon', pokemon.name]">
            <img [src]="pokemon.image" [alt]="pokemon.name" />
            <span class="card-number"
              >#{{ ('00' + pokemon.id).slice(-3) }}</span
            >
            <h2 class="card-name">{{ pokemon.name }}</h2>
          </a>
        }
      </div>
    }
  `,
})
export class HomePage {
  pokemons = resource({
    loader: ({ abortSignal }) => getPokemonList(abortSignal),
  });
}
