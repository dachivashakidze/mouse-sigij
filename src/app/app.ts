import { Component } from '@angular/core';
import { Color } from './color';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Color],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}