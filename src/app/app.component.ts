import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { TeamService } from './team.service';

@Component({
  selector: 'app-root',
  template: `
    <nav>
      <a routerLink="/">Pokédex</a> |
      <a routerLink="/equipe"
        >Mon équipe ({{ team.team().length }}/{{ team.max }})</a
      >
    </nav>
    <router-outlet />
  `,
  imports: [RouterOutlet, RouterLink],
})
export class AppComponent {
  team = inject(TeamService);
}
