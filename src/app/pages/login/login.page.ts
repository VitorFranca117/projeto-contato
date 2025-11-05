// login.page.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

// Firebase
import { Auth, signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, provideAuth, getAuth } from '@angular/fire/auth';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
})
export class LoginPage {
  email: string = '';
  senha: string = '';
  nome: string = '';
  modoCadastro: boolean = false;

  constructor(private auth: Auth, private router: Router) {}

async loginEmail() {
  if (!this.email || !this.senha) {
    alert('Preencha e-mail e senha.');
    return;
  }
  try {
    await signInWithEmailAndPassword(this.auth, this.email, this.senha);
    this.router.navigate(['/home']);
  } catch (error: any) {
    console.error('Erro ao logar:', error.message);
    alert('Erro: ' + error.message);
  }
}

async cadastrar() {
  try {
    await createUserWithEmailAndPassword(this.auth, this.email, this.senha);
    this.router.navigate(['/home']); // redireciona para HomePage
  } catch (error: any) {
    console.error('Erro ao cadastrar:', error.message);
  }
}

async loginGoogle() {
  const provider = new GoogleAuthProvider();
  try {
    await signInWithPopup(this.auth, provider);
    this.router.navigate(['/home']); // redireciona para HomePage
  } catch (error: any) {
    console.error('Erro ao logar com Google:', error.message);
  }
}

}
