import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { MaterialModule } from '../../shared/material.module';
import { ReportsRoutingModule } from './reports-routing.module';

import { ReportsListComponent } from './pages/reports-list.component';
import { ReportCreateComponent } from './pages/report-create.component';
import { ReportBuilderComponent } from './pages/report-builder.component';
import { ReportEntriesComponent } from './pages/report-entries.component';

@NgModule({
  declarations: [
    ReportsListComponent,
    ReportCreateComponent,
    ReportBuilderComponent,
    ReportEntriesComponent,   // <- IMPORTANTÍSSIMO: Entries declarado
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MaterialModule,
    ReportsRoutingModule,
  ],
})
export class ReportsModule {}
