import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReportsService } from '../data/reports.service'; // <-- AQUI
import { Report } from '../models/report';
import { Router } from '@angular/router';


@Component({
  selector: 'app-report-builder',
  templateUrl: './report-builder.component.html',
  styleUrls: ['./report-builder.component.css']
})
export class ReportBuilderComponent implements OnInit {
  report?: Report;

  // campos de “General Settings”
  name = '';
  measure = '';
  dateFormat = '';
  timezone = '';

  measures = ['Metric','Imperial'];
  dateFormats = ['MMM d, y','dd/MM/yyyy','MM/dd/yyyy'];
  timezones = ['UTC','America/Sao_Paulo','America/New_York','Europe/London'];

  constructor(
    private route: ActivatedRoute,
    private svc: ReportsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id')!;
    const r = this.svc.getById(id);
    if (!r) { this.router.navigate(['/reports']); return; }
    this.report = r;
    this.name = r.name;
  }

  save() {
    if (!this.report) return;
    this.svc.update(this.report.id, { name: this.name });
    // manter na página; você pode mostrar um snackbar/toast depois
  }

  back() {
    this.router.navigate(['/reports']);
  }
}
