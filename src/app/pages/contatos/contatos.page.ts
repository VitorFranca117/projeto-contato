import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Firestore, collectionData, collection, addDoc, doc, updateDoc, deleteDoc, query } from '@angular/fire/firestore';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

interface Contato {
  id?: string;
  nome: string;
  concluida: boolean;
}

@Component({
  selector: 'app-contatos',
  templateUrl: './contatos.page.html',
  styleUrls: ['./contatos.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
})
export class ContatosPage {
  novoContato: string = '';
  contatos$: Observable<Contato[]>;
  contatosCollection;

  constructor(private firestore: Firestore, private router: Router) {
    this.contatosCollection = collection(this.firestore, 'contatos');
    const q = query(this.contatosCollection);
    this.contatos$ = collectionData(q, { idField: 'id' }) as Observable<Contato[]>;
  }

  async adicionarContato() {
    if (!this.novoContato.trim()) return;

    await addDoc(this.contatosCollection, {
      nome: this.novoContato,
      concluida: false
    });

    this.novoContato = '';
  }

  async removerContato(id: string | undefined) {
    if (!id) return;
    const contatoDoc = doc(this.firestore, `contatos/${id}`);
    await deleteDoc(contatoDoc);
  }

  async toggleConcluida(contato: Contato) {
    if (!contato.id) return;
    const contatoDoc = doc(this.firestore, `contatos/${contato.id}`);
    await updateDoc(contatoDoc, {
      concluida: !contato.concluida
    });
  }

  voltarHome() {
    this.router.navigate(['/home']);
  }
}
