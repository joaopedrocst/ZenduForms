import { Component, OnInit } from '@angular/core';
import { FormsService, FormSummary } from '../../data/forms.service';

@Component({
  selector: 'app-forms-list',
  templateUrl: './forms-list.component.html',
  styleUrls: ['./forms-list.component.css']
})
export class FormsListComponent implements OnInit {
  q = '';
  forms: FormSummary[] = [];
  view: FormSummary[] = [];

  constructor(private svc: FormsService) {}

  ngOnInit(): void {
    this.forms = this.svc.list();
    this.view = this.forms;
  }

  applyFilter(value: string) {
    this.q = (value || '').toLowerCase().trim();
    this.view = !this.q
      ? this.forms
      : this.forms.filter(f =>
          f.name.toLowerCase().includes(this.q) ||
          f.owner.toLowerCase().includes(this.q)
        );
  }
}
