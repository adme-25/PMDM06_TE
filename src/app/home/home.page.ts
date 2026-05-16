import { Component, ViewChild } from '@angular/core';
import { Keyboard } from '@capacitor/keyboard';
import { IonInput } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  @ViewChild('miInput', { static: false }) inputComponent!: IonInput;

  constructor() {}

 // Método para la obtención del input nativo
  async getNativeInput(): Promise<HTMLInputElement> {
    return await this.inputComponent.getInputElement();
  }

  async mostrarTeclado() {
    try {
      const input = await this.getNativeInput();
      input.focus();
      await Keyboard.show();
    } catch (error) {
      console.error('Error al abrir el teclado:', error);
    }
  }

  async ocultarTeclado() {
    try {
      await Keyboard.hide();
      const input = await this.getNativeInput();
      input.blur();
    } catch (error) {
      console.error('Error al ocultar el teclado:', error);
    }
  }
}
