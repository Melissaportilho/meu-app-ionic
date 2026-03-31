import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ConceitosPageRoutingModule } from './conceitos-routing.module';

import { ConceitosPage } from './conceitos.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ConceitosPageRoutingModule
  ],
  declarations: [ConceitosPage]
})
export class ConceitosPageModule {}
