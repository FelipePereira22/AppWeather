import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WheatherPageComponent } from "./wheather-page/wheather-page.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, WheatherPageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AppWeather';
}
