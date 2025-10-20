import { Component, OnInit } from '@angular/core';
import { IonList, IonInput, IonItem, IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonImg } from "@ionic/angular/standalone";
import { FormsModule } from '@angular/forms';
import { FiguraTriangulo } from '../modelo/figura-geometrica';


@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  standalone: true,
  imports: [IonImg, IonList, IonInput, IonButton, IonItem, FormsModule, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle ],
})
export class TrianguloComponent  implements OnInit {

ladoAStr: string= "";
ladoBStr: string= "";
ladoCStr: string= "";
resultadoStr: string= "";
  constructor() { }

  ngOnInit() {}

calcularPerimetro() {
    const ladoA = parseFloat(this.ladoAStr);
    const ladoB = parseFloat(this.ladoBStr);
    const ladoC = parseFloat(this.ladoCStr);
    const figura = new FiguraTriangulo(ladoA, ladoB, ladoC);
    const perimetro = figura.calcularFiguraGeometrica();  
    this.resultadoStr = `El perímetro del Triangulo es: ${perimetro.toFixed(2)}`;
}

}

