import { Component } from '@angular/core';
import { WeatherService } from './services/weather.service';
import { Weather } from './models/weather.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  cityName: string = '';
  weather: Weather | null = null;
  loading: boolean = false;
  error: string = '';

  constructor(private weatherService: WeatherService) {}

  searchWeather() {
    if (!this.cityName.trim()) {
      this.error = 'Please enter a city name';
      return;
    }

    this.loading = true;
    this.error = '';
    this.weather = null;

    this.weatherService.getWeather(this.cityName).subscribe({
      next: (data) => {
        this.weather = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.detail || 'Failed to fetch weather data';
        this.loading = false;
      }
    });
  }

  getWeatherIconUrl(icon: string): string {
    return `https://openweathermap.org/img/wn/${icon}@2x.png`;
  }
}