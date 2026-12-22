import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NagivazioneComponent } from "./nagivazione/nagivazione.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NagivazioneComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'esame-finale';
}
