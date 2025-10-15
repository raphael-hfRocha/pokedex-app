import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EffectCardsCarouselComponent } from './components/EffectCardsCarousel/EffectCardsCarousel.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EffectCardsCarouselComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pokedex-app');
}
