import { environment } from '../environments/environment';

export interface PokemonSummary {
  id: number;
  name: string;
  image: string;
}

export interface PokemonDetail extends PokemonSummary {
  types: string[];
  height: number;
  weight: number;
  stats: { name: string; value: number }[];
  description: string;
}

export class PokemonNotFoundError extends Error {}

export function spriteUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

async function getJson(url: string, signal?: AbortSignal) {
  const response = await fetch(url, { signal });
  if (response.status === 404) {
    throw new PokemonNotFoundError();
  }
  if (!response.ok) {
    throw new Error(`Erreur HTTP ${response.status}`);
  }
  return response.json();
}

export async function getPokemonList(
  signal?: AbortSignal,
): Promise<PokemonSummary[]> {
  const data: { results: { name: string; url: string }[] } = await getJson(
    `${environment.pokeapiBaseUrl}/pokemon?limit=151`,
    signal,
  );
  return data.results.map((item) => {
    const id = Number(item.url.split('/').filter(Boolean).pop());
    return { id, name: item.name, image: spriteUrl(id) };
  });
}

export async function getPokemon(
  name: string,
  signal?: AbortSignal,
): Promise<PokemonDetail> {
  const data = await getJson(
    `${environment.pokeapiBaseUrl}/pokemon/${encodeURIComponent(name)}`,
    signal,
  );
  const species = await getJson(
    `${environment.pokeapiDescriptionUrl}/${data.id}`,
    signal,
  );
  const description: string =
    species.flavor_text_entries.find(
      (entry: { language: { name: string } }) => entry.language.name === 'fr',
    )?.flavor_text ?? 'Aucune description disponible.';

  return {
    id: data.id,
    name: data.name,
    image:
      data.sprites.other?.['official-artwork']?.front_default ??
      spriteUrl(data.id),
    types: data.types.map((t: { type: { name: string } }) => t.type.name),
    height: data.height / 10,
    weight: data.weight / 10,
    stats: data.stats.map(
      (s: { base_stat: number; stat: { name: string } }) => ({
        name: s.stat.name,
        value: s.base_stat,
      }),
    ),
    description: description.replace(/[\n\f]+/g, ' ').trim(),
  };
}
