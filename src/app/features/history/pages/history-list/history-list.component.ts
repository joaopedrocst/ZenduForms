import { Component, OnInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';

interface HistoryItem {
  audit: string;
  subject: string;
  action: string;
  contact: string;
  customer: string;
  form: string;
}

@Component({
  selector: 'app-history-list',
  templateUrl: './history-list.component.html',
  styleUrls: ['./history-list.component.css']
})
export class HistoryListComponent implements OnInit {
  displayedColumns = ['audit', 'subject', 'action', 'contact', 'customer', 'form'];
  dataSource = new MatTableDataSource<HistoryItem>([]);
  q = '';
  dateFilter: string = '';

  ngOnInit(): void {
    // mock data (depois pode vir de um service)
    this.dataSource.data = [
      { audit: 'Oct 30 3:37 PM, 2020', subject: 'Test Form', action: 'Created New Task', contact: 'Benisio Del Toro', customer: 'Nike', form: 'Company Group Only' },
      { audit: 'Oct 30 3:37 PM, 2020', subject: 'Company Group Only', action: 'Created New Task', contact: 'Konstantin Konstantinov', customer: 'Adidas', form: 'Company Group Only' },
      { audit: 'Oct 30 3:37 PM, 2020', subject: 'Reporting incidents', action: 'Viewed By', contact: 'My Customer 2', customer: 'Coca Cola', form: 'Company Group Only' },
      { audit: 'Oct 30 3:37 PM, 2020', subject: 'Mail Form', action: 'Viewed By', contact: 'Belous Raisa', customer: 'Pepsi LTD', form: 'Company Group Only' },
      { audit: 'Oct 30 3:37 PM, 2020', subject: 'Contact Form', action: 'Viewed By', contact: 'Baron Mayya', customer: 'GoFleet Office', form: 'Company Group Only' },
      { audit: 'Oct 30 3:37 PM, 2020', subject: 'Reporting Incidents', action: 'Status Changed', contact: 'Altshuller Sima', customer: 'General Motors Company', form: 'Company Group Only' },
    ];
  }

  applyFilter(value: string) {
    this.q = value.trim().toLowerCase();
    this.dataSource.filterPredicate = (item, filter) =>
      item.subject.toLowerCase().includes(filter) ||
      item.customer.toLowerCase().includes(filter) ||
      item.form.toLowerCase().includes(filter);
    this.dataSource.filter = this.q;
  }

  filterByDate(event: any) {
    this.dateFilter = event.target.value;
    console.log('Date filter applied:', this.dateFilter);
  }
}
