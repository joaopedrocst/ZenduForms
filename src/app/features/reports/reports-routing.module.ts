import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ReportsListComponent } from './pages/reports-list.component';
import { ReportCreateComponent } from './pages/report-create.component';
import { ReportBuilderComponent } from './pages/report-builder.component';

const routes: Routes = [
  { path: '', component: ReportsListComponent },        // /reports
  { path: 'create', component: ReportCreateComponent }, // /reports/create
  { path: ':id', component: ReportBuilderComponent },   // /reports/:id  (Entries fica dentro do Builder)
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ReportsRoutingModule {}
