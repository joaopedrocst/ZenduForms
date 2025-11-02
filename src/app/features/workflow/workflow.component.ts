import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';

type GeotabRule = { id: string; name: string };
type RelatedForm = { id: string; name: string };

@Component({
  selector: 'app-workflow',
  templateUrl: './workflow.component.html',
  styleUrls: ['./workflow.component.css'],
})
export class WorkflowComponent {
  form: FormGroup;

  // mock de dados (troque por service depois)
  geotabRules: GeotabRule[] = [
    { id: 'rule-1', name: 'Pick Geotab Rule' },
    { id: 'hard-brake', name: 'Hard Brake' },
    { id: 'speeding', name: 'Speeding' },
    { id: 'after-hours', name: 'After Hours' },
  ];

  relatedForms: RelatedForm[] = [
    { id: 'form-0', name: 'Pick up Related Form' },
    { id: 'safety', name: 'Driver Safety' },
    { id: 'inspection', name: 'Vehicle Inspection' },
    { id: 'incident', name: 'Incident Report' },
  ];

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      rows: this.fb.array([this.newRow()]),
    });
  }

  get rows(): FormArray<FormGroup> {
    return this.form.get('rows') as FormArray<FormGroup>;
  }

  newRow(): FormGroup {
    return this.fb.group({
      ruleId: [this.geotabRules[0].id],
      relatedFormId: [this.relatedForms[0].id],
      dueDate: [null],
    });
  }

  addRow(): void {
    this.rows.push(this.newRow());
  }

  removeRow(idx: number): void {
    if (this.rows.length > 1) this.rows.removeAt(idx);
  }

  save(): void {
    // aqui você envia para a API
    console.log('WORKFLOW PAYLOAD', this.form.value);
    alert('Saved ✔️');
  }
}
