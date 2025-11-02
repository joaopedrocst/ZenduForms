// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WorkflowComponent } from './features/workflow/workflow.component';
import { HistoryListComponent } from './features/history/pages/history-list/history-list.component';

const routes: Routes = [

  // sua rota inicial (ajuste se quiser outra)
  { path: '', redirectTo: 'reports', pathMatch: 'full' },

  // Reports lazy-loaded (recomendado)
  {
    path: 'reports',
    loadChildren: () =>
      import('./features/reports/reports.module').then(m => m.ReportsModule),
  },

  { path: 'history', component: HistoryListComponent },

  // Workflow (direta, já que está OK)
  { path: 'workflow', component: WorkflowComponent },

  // coloque SEMPRE por último
  { path: '**', redirectTo: 'reports' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
