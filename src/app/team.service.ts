import { computed, Injectable, signal } from '@angular/core';
import { PokemonSummary, spriteUrl } from './api';

@Injectable({ providedIn: 'root' })
export class TeamService {
  readonly max = 6;
  private readonly members = signal<PokemonSummary[]>([]);

  readonly team = this.members.asReadonly();
  readonly isFull = computed(() => this.members().length >= this.max);

  has(id: number): boolean {
    return this.members().some((p) => p.id === id);
  }

  add(pokemon: PokemonSummary): void {
    if (this.isFull() || this.has(pokemon.id)) return;
    const { id, name } = pokemon;
    this.members.update((team) => [
      ...team,
      { id, name, image: spriteUrl(id) },
    ]);
  }

  remove(id: number): void {
    this.members.update((team) => team.filter((p) => p.id !== id));
  }
}
