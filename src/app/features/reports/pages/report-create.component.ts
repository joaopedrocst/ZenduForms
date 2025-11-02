import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ReportsService } from '../data/reports.service';

@Component({
  selector: 'app-report-create',
  templateUrl: './report-create.component.html',
  styleUrls: ['./report-create.component.css']
})
export class ReportCreateComponent {
  name = '';
  form = '';
  owner = 'ZenduForms User';
  forms = ['Support', 'Sales', 'HR', 'Ops', 'Warehouse', 'Depot', 'RMA', 'Visits'];

  constructor(private svc: ReportsService, private router: Router) {}

  save() {
    if (!this.name || !this.form) {
      alert('Please fill out both fields.');
      return;
    }

    const created = this.svc.create({ name: this.name, form: this.form, owner: this.owner });
    console.log('✅ Report created:', created);

    // 🔗 Leva para o builder do novo report
    this.router.navigate(['/reports', created.id, 'builder']);
  }
}
