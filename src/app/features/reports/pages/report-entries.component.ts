import {
  Component, Input, OnChanges, ViewChild, AfterViewInit, ElementRef
} from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { SelectionModel } from '@angular/cdk/collections';
import { Entry } from '../models/entry';
import { ReportsService } from '../data/reports.service';

@Component({
  selector: 'app-report-entries',
  templateUrl: './report-entries.component.html',
  styleUrls: ['./report-entries.component.css']
})
export class ReportEntriesComponent implements OnChanges, AfterViewInit {
  @Input() reportId!: string;

  displayedColumns = [
    'select', 'tripDate', 'startTime', 'question3',
    'vehicleId', 'odoStart', 'odoEnd', 'email', 'submitTime'
  ];
  data = new MatTableDataSource<Entry>([]);
  selection = new SelectionModel<Entry>(true, []);
  q = '';
  filterBy: '' | 'email' | 'vehicle' = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  // usado pelo botão Print
  @ViewChild('entriesTable') entriesTable!: ElementRef<HTMLTableElement>;

  // --- helpers do footer (range "1–10 of N") ---
  get pageSize(): number {
    return this.paginator ? this.paginator.pageSize : 10;
  }
  get pageIndex(): number {
    return this.paginator ? this.paginator.pageIndex : 0;
  }
  get total(): number {
    return this.data?.filteredData?.length ?? 0;
  }
  get from(): number {
    return this.total ? (this.pageIndex * this.pageSize) + 1 : 0;
  }
  get to(): number {
    return Math.min((this.pageIndex + 1) * this.pageSize, this.total);
  }

  constructor(private svc: ReportsService) {}

  // ========= ciclo de vida =========
  ngOnChanges(): void {
    if (!this.reportId) return;
    const rows = this.svc.entriesFor(this.reportId);
    this.data = new MatTableDataSource(rows);

    // filtro por texto/coluna
    this.data.filterPredicate = (r: Entry, filter: string) => {
      filter = filter.toLowerCase();
      if (this.filterBy === 'email')   return r.email.toLowerCase().includes(filter);
      if (this.filterBy === 'vehicle') return r.vehicleId.toLowerCase().includes(filter);
      return (
        r.tripDate.toLowerCase().includes(filter)   ||
        r.startTime.toLowerCase().includes(filter)  ||
        r.vehicleId.toLowerCase().includes(filter)  ||
        r.odoStart.toLowerCase().includes(filter)   ||
        r.odoEnd.toLowerCase().includes(filter)     ||
        r.email.toLowerCase().includes(filter)      ||
        r.submitTime.toLowerCase().includes(filter)
      );
    };

    this.attachTableHelpers(); // tenta plugar (pode não existir ainda)
  }

  ngAfterViewInit(): void {
    this.attachTableHelpers(); // garante após a view existir
  }

  private attachTableHelpers() {
    if (!this.data) return;
    if (this.paginator) this.data.paginator = this.paginator;
    if (this.sort) {
      this.data.sort = this.sort;

      // ordenar "123.45 miles" como número e normalizar horário
      this.data.sortingDataAccessor = (item: Entry, prop: string) => {
        switch (prop) {
          case 'odoStart':
          case 'odoEnd':
            return parseFloat((item as any)[prop].split(' ')[0]); // pega só o número
          case 'tripDate':
            return item.tripDate; // string já padronizada
          case 'startTime': {
            const v = (item.startTime || '').toLowerCase();
            const m = v.match(/(\d+):(\d+)\s*(am|pm)/);
            if (!m) return v;
            const hh = parseInt(m[1], 10);
            const mm = parseInt(m[2], 10);
            const ap = m[3];
            const h24 = (hh % 12) + (ap === 'pm' ? 12 : 0);
            return h24 * 60 + mm;
          }
          default:
            return (item as any)[prop] ?? '';
        }
      };
    }
  }

  // ========= filtros =========
  applyFilter(val: string) {
    this.q = val.trim().toLowerCase();
    this.data.filter = this.q;
    if (this.data.paginator) this.data.paginator.firstPage();
  }

  // ========= seleção =========
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.data.filteredData.length;
    return numSelected === numRows;
  }
  masterToggle() {
    this.isAllSelected()
      ? this.selection.clear()
      : this.data.filteredData.forEach(row => this.selection.select(row));
  }
  toggle(row: Entry) { this.selection.toggle(row); }

  // ========= Print =========
  printTable() {
    const html = this.entriesTable?.nativeElement?.outerHTML || '';
    const w = window.open('', '_blank', 'noopener,noreferrer,width=1200,height=800');
    if (!w) return;
    w.document.write(`
      <html>
        <head>
          <title>Entries</title>
          <style>
            body { font: 12px Arial, sans-serif; padding: 16px; }
            table { border-collapse: collapse; width: 100%; }
            th, td { border: 1px solid #ccc; padding: 6px 8px; text-align: left; }
            th { background:#f0f0f0; }
          </style>
        </head>
        <body>
          <h2 style="margin:0 0 12px 0;">Entries</h2>
          ${html}
          <script>window.onload = () => window.print();</script>
        </body>
      </html>
    `);
    w.document.close();
  }

  // ========= Export PDF =========
  async exportPdf() {
    const [{ jsPDF }, autoTableModule] = await Promise.all([
      import('jspdf'),
      import('jspdf-autotable')
    ]);
    const autoTable = (autoTableModule as any).default;

    const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });

    const headers = [
      'Trip Date (Question 4)',
      'Start Time (Question 3)',
      'Vehicle ID (Question 2)',
      'Vehicle ID',
      'Odometer Start',
      'Odometer End',
      'Submissions Email ID',
      'Submissions Time'
    ];

    // respeita filtro e ordem atuais
    let source: Entry[] = this.data.filteredData;
    if (this.sort && this.sort.active && this.sort.direction) {
      const dir = this.sort.direction === 'asc' ? 1 : -1;
      source = [...source].sort((a, b) => {
        const av = this.data.sortingDataAccessor(a, this.sort.active);
        const bv = this.data.sortingDataAccessor(b, this.sort.active);
        return (av < bv ? -1 : av > bv ? 1 : 0) * dir;
      });
    }

    const body = source.map(r => [
      r.tripDate, r.startTime, r.question3, r.vehicleId,
      r.odoStart, r.odoEnd, r.email, r.submitTime
    ]);

    doc.setFontSize(16);
    doc.text('Entries', 40, 40);

    autoTable(doc, {
      head: [headers],
      body,
      startY: 60,
      styles: { fontSize: 9, cellPadding: 4 },
      headStyles: { fillColor: [240,240,240], textColor: 20 },
      margin: { left: 40, right: 40 }
    });

    const file = `entries_${this.reportId || 'report'}.pdf`;
    doc.save(file);
  }
}
