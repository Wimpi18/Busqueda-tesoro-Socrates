import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { FinalStageData } from '../../models';
import { GameService } from '../../game.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-final-stage',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="card final-card" *ngIf="finalData$ | async as data">
      <h2>{{ data.title }}</h2>
      <p>{{ data.description }}</p>

      <div class="cipher-box mixed">
        <h4>Clave Combinada</h4>
        <p>{{ data.combinedCipher.part1_morse }}</p>
        <p>{{ data.combinedCipher.part2_eucalipto }}</p>
        <p>{{ data.combinedCipher.part3_tictactoe }}</p>
      </div>

      <div class="input-area">
        <label for="finalAnswer">Introduce la palabra clave final:</label>
        <input
          type="text"
          id="finalAnswer"
          [(ngModel)]="answer"
          (keyup.enter)="checkAnswer()"
          placeholder="Respuesta..."
        />
        <button class="scout-btn" (click)="checkAnswer()">Abrir el cofre</button>
        <p *ngIf="showError" class="error-msg">Esa no es la clave correcta, ¡sigan intentando!</p>
      </div>
    </div>
  `,
  styles: [
    `
      .final-card {
        border: 2px solid #d4af37;
        background-color: #fffbec;
      }
      .mixed p {
        margin: 10px 0;
        font-family: monospace;
        font-size: 1.1em;
      }
      .input-area {
        margin-top: 20px;
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      input {
        padding: 10px;
        font-size: 1em;
      }
      .error-msg {
        color: #d9534f;
        font-weight: bold;
      }
    `,
  ],
})
export class FinalStageComponent {
  finalData$: Observable<FinalStageData | null>;
  answer: string = '';
  showError = false;

  constructor(private gameService: GameService) {
    this.finalData$ = this.gameService.finalStage$;
  }

  checkAnswer() {
    this.showError = false;
    if (!this.gameService.checkFinalAnswer(this.answer)) {
      this.showError = true;
      this.answer = '';
    }
  }
}
