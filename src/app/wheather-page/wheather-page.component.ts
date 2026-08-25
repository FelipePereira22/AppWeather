import { Component, inject, signal } from '@angular/core';
import { WheatherSearchComponent } from '../wheather-search/wheather-search.component';
import { WeatherCardComponent } from '../weather-card/weather-card.component';
import { WeatherResponse } from '../weather.model';
import { WeatherService } from '../weather.service';

@Component({
  selector: 'app-wheather-page',
  imports: [WheatherSearchComponent, WeatherCardComponent],
  templateUrl: './wheather-page.component.html',
  styleUrl: './wheather-page.component.css'
})
export class WheatherPageComponent {
  private weatherService = inject(WeatherService);

  weatherData = signal<WeatherResponse | null>(null);
  isLoading = signal(false);
  errorMessage = signal('');

  onSearchCity(city: string){
    this.weatherData.set(null);
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.weatherService.getWeatherByCity(city).subscribe({
      next: (data) => {
        this.weatherData.set(data);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Cidade não encontrada. Tente novamente.')
        this.isLoading.set(false)
      }
    })
  }
}
