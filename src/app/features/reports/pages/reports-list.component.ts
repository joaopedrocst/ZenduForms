import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { ReportsService } from '../data/reports.service';
import { Report } from '../models/report';

type SortKey = 'newest' | 'oldest' | 'name';

@Component({
  selector: 'app-reports-list',
  templateUrl: './reports-list.component.html',
  styleUrls: ['./reports-list.component.css'],
})
export class ReportsListComponent implements OnInit, AfterViewInit {
  displayedColumns = ['name','createdAt','updatedAt','owner','form','actions'];
  data = new MatTableDataSource<Report>([]);
  q = '';
  sortBy: SortKey = 'newest';

  pageSize = 5;

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(public router: Router, private svc: ReportsService) {}

  ngOnInit(): void { this.load(); }

  ngAfterViewInit(): void {
    this.data.paginator = this.paginator;
  }

  load() {
    const all = this.svc.list();
    this.data.data = this.applySort(all);
    this.applyFilter(this.q);
  }

  applyFilter(value: string) {
    this.q = (value || '').trim().toLowerCase();
    this.data.filterPredicate = (r, filter) =>
      r.name.toLowerCase().includes(filter) ||
      r.owner.toLowerCase().includes(filter) ||
      r.form.toLowerCase().includes(filter);
    this.data.filter = this.q;
    if (this.data.paginator) this.data.paginator.firstPage();
  }

  changeSort(value: SortKey) {
    this.sortBy = value;
    this.load();
  }

  private applySort(list: Report[]): Report[] {
    switch (this.sortBy) {
      case 'name':   return [...list].sort((a,b)=>a.name.localeCompare(b.name));
      case 'oldest': return [...list].sort((a,b)=>a.updatedAt.localeCompare(b.updatedAt));
      default:       return [...list].sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));
    }
  }

  // helpers de navegação/ações
  open(r: Report) { this.router.navigate(['/reports', r.id]); }
  edit(r: Report) { this.router.navigate(['/reports', r.id]); } // ajuste se tiver rota /edit
  confirmDelete(r: Report) {
    if (confirm(`Delete report "${r.name}"?`)) {
      this.svc.delete(r.id);
      this.load();
    }
  }

  // normaliza string -> Date para o pipe
  toDate(v: string | Date): Date { return v instanceof Date ? v : new Date(v); }

  // paginação para os itens renderizados
  get pageIndex(): number { return this.paginator ? this.paginator.pageIndex : 0; }
  get pageItems(): Report[] {
    const arr = this.data.filteredData;
    const start = this.pageIndex * this.pageSize;
    return arr.slice(start, start + this.pageSize);
  }
  get total() { return this.data.filteredData.length; }
}
