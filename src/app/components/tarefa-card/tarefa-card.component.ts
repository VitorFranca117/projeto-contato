import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-tarefa-card',
  templateUrl: './tarefa-card.component.html',
  imports: [IonicModule, CommonModule],
})
export class TarefaCardComponent {
  @Input() tarefa: any;
  @Output() onExcluir = new EventEmitter<string>();

  excluir() {
    this.onExcluir.emit(this.tarefa.id);
  }
}
