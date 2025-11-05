import { Injectable } from '@angular/core';
import { Firestore, collectionData, collection, addDoc, doc, updateDoc, deleteDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

export interface Contato {
  id?: string;
  nome: string;
  concluida: boolean;
}

@Injectable({ providedIn: 'root' })
export class ContatoService {
  constructor(private firestore: Firestore) {}

  private contatosRef = collection(this.firestore, 'contatos');

  listar(): Observable<Contato[]> {
    return collectionData(this.contatosRef, { idField: 'id' }) as Observable<Contato[]>;
  }

  adicionar(contato: Contato) {
    return addDoc(this.contatosRef, contato);
  }

  atualizar(contato: Contato) {
    const contatoDoc = doc(this.firestore, `contatos/${contato.id}`);
    return updateDoc(contatoDoc, { nome: contato.nome, concluida: contato.concluida });
  }

  remover(id: string) {
    const contatoDoc = doc(this.firestore, `contatos/${id}`);
    return deleteDoc(contatoDoc);
  }
}
