import { Component, input } from '@angular/core';
import { WeatherResponse } from '../weather.model';

@Component({
  selector: 'app-weather-card',
  imports: [],
  templateUrl: './weather-card.component.html',
  styleUrl: './weather-card.component.css'
})
export class WeatherCardComponent {
  weather = input.required<WeatherResponse>();
  protected math = Math
  formatTime(timestamp: number): string{
    return new Date(timestamp * 1000).toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

}
