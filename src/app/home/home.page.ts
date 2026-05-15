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

   async entrarEnInput(){
    try {
      // 1. Obtiene el elemento HTML nativo input (<input>) oculto dentro de <ion-input>
      const inputNativo = await this.inputComponent.getInputElement();
      
      // 2. Asegura el foco en el elemento interno
      inputNativo.focus();
      
      // 3. Llama explícitamente a Capacitor para desplegar el teclado nativo
      await Keyboard.show();
    } catch (error) {
      console.error('Error al abrir el teclado:', error);
    }
  }

  async alPulsarEnter(){
        try {
      // 1. Oculta el teclado en pantalla inmediatamente
      await Keyboard.hide();

      // 2. Remueve el foco (cursor) del input nativo
      const inputNativo = await this.inputComponent.getInputElement();
      inputNativo.blur();
    } catch (error) {
      console.error('Error al ocultar el teclado:', error);
    }
  }

}
