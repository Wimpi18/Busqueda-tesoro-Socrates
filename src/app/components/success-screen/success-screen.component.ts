import { Component } from '@angular/core';
import { GameService } from '../../game.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-success-screen',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card success-card">
      <h1>🎉 ¡Felicidades {{ teamName }}! 🎉</h1>
      <h2>🏴‍☠️ Encontraste el tesoro ARGH! 🏴‍☠️</h2>
      <div class="final-instruction">
        <p>Ve y como último requisito:</p>
        <h3>CANTA A TODO PULMÓN la presentación de tu equipo con tu dirigente.</h3>
      </div>
    </div>
  `,
  styles: [
    `
      .success-card {
        text-align: center;
        background-color: #dff0d8;
        border-color: #d6e9c6;
        animation: popIn 0.5s ease-out;
      }
      h1 {
        color: #3c763d;
      }
      .final-instruction {
        margin-top: 30px;
        padding: 20px;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 10px;
      }
      h3 {
        color: #d9534f;
        font-size: 1.5em;
      }
      @keyframes popIn {
        from {
          transform: scale(0.8);
          opacity: 0;
        }
        to {
          transform: scale(1);
          opacity: 1;
        }
      }
    `,
  ],
})
export class SuccessScreenComponent {
  teamName: string;
  constructor(private gameService: GameService) {
    this.teamName = this.gameService.getCurrentTeamName();
  }
}
