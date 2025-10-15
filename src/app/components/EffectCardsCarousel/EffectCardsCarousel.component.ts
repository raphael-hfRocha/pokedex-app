import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Swiper } from 'swiper';
import { EffectCards } from 'swiper/modules';

@Component({
    selector: 'effect-cards-carousel',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './EffectCardsCarousel.component.html',
    styleUrl: './EffectCardsCarousel.component.css'
})
export class EffectCardsCarouselComponent implements OnInit {
    ngOnInit(): void {
     const options: any = {
            effect: 'cards',
            grabCursor: true,
            modules: [EffectCards],
        };
        new Swiper('.mySwiper', options);
    }
}