import { Injectable, inject } from '@angular/core';
import { WeatherResponse } from '../app/weather.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class WeatherService {

  private http = inject(HttpClient);
  private apiUrl = 'https://api.openweathermap.org/data/2.5/weather';
  private apiKey = 'b71e33c570f4aecc85bde03ac53c5800';

  getWeatherByCity(city: string): Observable<WeatherResponse>{
    const url = `${this.apiUrl}?q=${city}&appid=${this.apiKey}&units=metric&lang=pt_br`;
    return this.http.get<WeatherResponse>(url);
  }
}
