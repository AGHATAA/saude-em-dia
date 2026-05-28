import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {

  peso=0;
  altura=0
  idade=0
  sexo = ""
  imc=0
  res=0
  gorduraCorporal=0
  massamuscular=0
  GastoCaloricoBasal=0

  constructor() {}

  calculos(){

      // Se a altura for inserida em cm, converte para metros
      if (this.altura > 3) {
        this.altura = this.altura / 100;
      }

    // calculo mc

  if (this.altura > 0){
   this.imc = this.peso/(this.altura* this.altura)}
   else {
  this.imc = 0;
   }

// gordura corporal


  if (this.imc > 0) {
    if (this.sexo === "f") {
      
      // Fórmula para mulheres
      this.gorduraCorporal = 1.2 * this.imc + 0.3 * this.idade - 5.2;
      this.massamuscular = 0.252 *this.peso + 0.267 * this.altura*100 - 19.2

      // temos esse * que era para ser - na formula
      this.GastoCaloricoBasal = 447.593 +( 9.247* this.peso) + (3.098* this.altura*100) -(4.330 * this.idade)
     
    } else if (this.sexo === "m") {
      // Fórmula para homens
      this.gorduraCorporal = 1.2 * this.imc + 0.3 * this.idade - 10.8;
      this.massamuscular = 0.407 *this.peso + 0.473 * this.altura * 100 - 48.3

      this.GastoCaloricoBasal = 88.362 + ( 13.397* this.peso) + (4.799* this.altura*100) -(5.677 * this.idade)
     
   
  }
}




















  }





}

