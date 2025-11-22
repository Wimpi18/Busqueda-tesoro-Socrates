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

      <!-- Contenedor de la clave combinada con estilos mejorados -->
      <div class="cipher-box mixed">
        <h4>🗝️ Clave Combinada 🗝️</h4>
        <p class="cipher-part">1) {{ data.combinedCipher.part1_morse }}</p>
        <p class="cipher-part">2) {{ data.combinedCipher.part2_eucalipto }}</p>
        <p class="cipher-part">3) {{ data.combinedCipher.part3_tictactoe }}</p>
      </div>

      <!-- IMAGEN: Pista final con adaptación responsiva -->
      <img
        *ngIf="data.imageHint"
        [src]="data.imageHint"
        alt="Pista final de la aventura"
        class="final-image-clue"
      />

      <div class="input-area">
        <label for="finalAnswer">Introduce la palabra clave final:</label>
        <input
          type="text"
          id="finalAnswer"
          [(ngModel)]="answer"
          (keyup.enter)="checkAnswer()"
          placeholder="Respuesta..."
        />
        <button class="scout-btn primary" (click)="checkAnswer()">Abrir el cofre</button>
        <p *ngIf="showError" class="error-msg">Esa no es la clave correcta, ¡sigan intentando!</p>
      </div>
    </div>
  `,
  styles: [
    `
      .final-card {
        border: 3px solid #d4af37; /* Borde dorado/tesoro */
        background-color: #fffbec; /* Fondo de pergamino */
        padding: 25px;
        box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
      }

      /* --- Estilo de Imagen Adaptable --- */
      .final-image-clue {
        max-width: 100%;
        height: auto;
        display: block;
        margin: 20px auto;
        border-radius: 12px;
        box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
      }

      /* --- Estilo de la Clave Combinada --- */
      .cipher-box.mixed {
        margin: 25px 0;
        padding: 20px;
        background: #343a40; /* Fondo oscuro (pizarra o código) */
        color: #1aff4d; /* Texto verde brillante/neón para contraste */
        border-radius: 8px;
        border: 2px dashed #4e555b;
      }
      .cipher-box.mixed h4 {
        color: #d4af37; /* Título en color dorado */
        text-align: center;
        margin-bottom: 15px;
        font-size: 1.2em;
        text-transform: uppercase;
      }
      .cipher-part {
        margin: 8px 0;
        font-family: 'Courier New', monospace; /* Clave en fuente monoespacio */
        font-size: 1em;
        padding-left: 10px;
        border-left: 2px solid #1aff4d;
      }

      /* --- Área de Input --- */
      .input-area {
        margin-top: 25px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        align-items: stretch;
      }
      label {
        font-weight: 600;
        color: #333;
      }
      input {
        padding: 12px;
        font-size: 1em;
        border: 2px solid #ccc;
        border-radius: 6px;
        transition: border-color 0.2s;
      }
      input:focus {
        border-color: #007bff;
        outline: none;
      }
      .error-msg {
        color: #d9534f;
        font-weight: bold;
        text-align: center;
        margin-top: 10px;
      }

      /* Botón adaptado a scout-btn/primary */
      .scout-btn.primary {
        background-color: #28a745;
        border: none;
        color: white;
        padding: 12px 20px;
        border-radius: 6px;
        cursor: pointer;
        transition: background-color 0.2s, transform 0.1s;
      }
      .scout-btn.primary:hover {
        background-color: #218838;
      }
    `,
  ],
})
export class FinalStageComponent {
  finalData$: Observable<FinalStageData | null>;
  answer: string = '';
  showError = false;

  constructor(private gameService: GameService) {
    // Asumiendo que el GameService expone el Observable para la etapa final
    this.finalData$ = this.gameService.finalStage$;
  }

  checkAnswer() {
    this.showError = false;
    // Debes tener implementada la lógica checkFinalAnswer en tu GameService
    if (!this.gameService.checkFinalAnswer(this.answer)) {
      this.showError = true;
      this.answer = '';
    }
  }
}
