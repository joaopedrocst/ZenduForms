import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsRoutingModule } from './forms-routing.module';
import { FormsListComponent } from './pages/forms-list/forms-list.component';
import { FormsModule as NgFormsModule } from '@angular/forms';
import { MaterialModule } from '../../shared/material.module';

@NgModule({
  declarations: [FormsListComponent],
  imports: [
    CommonModule,
    FormsRoutingModule,
    NgFormsModule,
    MaterialModule
  ]
})
export class FormsFeatureModule {}
