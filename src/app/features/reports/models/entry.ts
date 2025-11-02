export interface Entry {
  id: string;
  reportId: string;

  tripDate: string;        // ex: '2020-12-20'
  startTime: string;       // ex: '13:33 PM'
  question3: string;       // coluna “Question 3”
  vehicleId: string;
  odoStart: string;        // '81.34 miles'
  odoEnd: string;          // '121.04 miles'
  email: string;
  submitTime: string;      // ex: '2020-12-14 9:02 PM'
}
