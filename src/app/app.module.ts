import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { WorkflowModule } from './features/workflow/workflow.module';

// importa o Topbar
import { TopbarComponent } from './core/components/topbar.component';

// se o Topbar usa Angular Material (icon, button, etc.)
import { MaterialModule } from './shared/material.module';
import { HistoryListComponent } from './features/history/pages/history-list/history-list.component';

@NgModule({
  declarations: [
    AppComponent,
    TopbarComponent,
    HistoryListComponent,        // <-- adicionado aqui
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    RouterModule,           // se o Topbar tem routerLink
    MaterialModule,         // se o Topbar usa componentes Material
    AppRoutingModule,
    WorkflowModule,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
