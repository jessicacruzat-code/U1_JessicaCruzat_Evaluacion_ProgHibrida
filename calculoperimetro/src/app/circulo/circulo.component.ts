import { Component, OnInit } from '@angular/core';
import { IonList, IonInput, IonItem, IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonImg } from "@ionic/angular/standalone";
import { FormsModule } from '@angular/forms';
import { FiguraCirculo } from '../modelo/figura-geometrica';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
    imports: [IonImg, IonList, IonInput, IonButton, IonItem, FormsModule, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle ],

})
export class CirculoComponent  implements OnInit {

  radioStr: string= "";
  resultado: string= "";
  constructor() { }

  ngOnInit() {}
calcularPerimetro() {
  const radio = parseFloat(this.radioStr);
  const figura = new FiguraCirculo(radio);
  const perimetro = figura.calcularFiguraGeometrica();  
  this.resultado = `El perímetro del círculo es: ${perimetro.toFixed(2)}`;
}

}
