import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AplicacoesPageRoutingModule } from './aplicacoes-routing.module';

import { AplicacoesPage } from './aplicacoes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AplicacoesPageRoutingModule
  ],
  declarations: [AplicacoesPage]
})
export class AplicacoesPageModule {}
