import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FavoritesStore } from '../../services/favorite.store';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  constructor(public readonly favorites: FavoritesStore) {}

}
