import { Injectable } from '@angular/core';

export interface FormSummary {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  owner: string;
  submissions: number;
}

@Injectable({ providedIn: 'root' })
export class FormsService {
  private forms: FormSummary[] = [
    {
      id: '1',
      name: 'Product Delivery Form Test',
      createdAt: 'Dec 24, 2020',
      updatedAt: 'Dec 24, 2020',
      owner: 'zendudemo-trax@zenduit.com',
      submissions: 2
    },
    {
      id: '2',
      name: 'Bill of Landing Page',
      createdAt: 'Dec 26, 2020',
      updatedAt: 'Dec 26, 2020',
      owner: 'johndodson@zenduit.com',
      submissions: 5
    },
    {
      id: '3',
      name: 'Geotab odometer Test',
      createdAt: 'Dec 27, 2020',
      updatedAt: 'Dec 29, 2020',
      owner: 'joshuatrefue@zenduit.com',
      submissions: 1
    },
    {
      id: '4',
      name: 'Billing Regular Form',
      createdAt: 'Dec 28, 2020',
      updatedAt: 'Dec 29, 2020',
      owner: 'christianbale@zenduit.com',
      submissions: 3
    },
    {
      id: '5',
      name: 'Test Form Submissions',
      createdAt: 'Dec 30, 2020',
      updatedAt: 'Dec 30, 2020',
      owner: 'margaretleblanc@zenduit.com',
      submissions: 7
    }
  ];

  list(): FormSummary[] {
    return this.forms;
  }
}
