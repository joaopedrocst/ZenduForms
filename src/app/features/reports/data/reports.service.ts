import { Injectable } from '@angular/core';
import { Report } from '../models/report';
import { Entry } from '../models/entry';   // ✅ importa o tipo das entradas

/** Chaves de armazenamento (fora da classe) */
const KEY = 'zf_reports_mock';
const KEY_ENTRIES = 'zf_entries_mock';

@Injectable({ providedIn: 'root' })
export class ReportsService {
  // ====== Persistência base de Reports ======
  private write(list: Report[]) {
    localStorage.setItem(KEY, JSON.stringify(list));
  }
  private read(): Report[] {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]') as Report[];
    } catch {
      return [];
    }
  }

  // ====== API pública: Reports ======
  list(): Report[] {
    const all = this.read();
    if (all.length === 0) {
      this.seed();
      return this.read();
    }
    return all;
  }

  delete(id: string): void {
    const all = this.read().filter(r => r.id !== id);
    this.write(all);
  }

  /** Cria um report e retorna o objeto criado (com id) */
  create(partial: Pick<Report, 'name' | 'form' | 'owner'>): Report {
    const now = new Date().toISOString();
    const all = this.read();
    const id =
      (globalThis as any).crypto?.randomUUID
        ? (globalThis as any).crypto.randomUUID()
        : String(Date.now());

    const r: Report = {
      id,
      name: partial.name,
      form: partial.form,
      owner: partial.owner,
      createdAt: now,
      updatedAt: now,
    };
    all.unshift(r);
    this.write(all);
    return r;
  }

  getById(id: string): Report | undefined {
    return this.read().find(r => r.id === id);
  }

  update(id: string, patch: Partial<Report>): Report | undefined {
    const all = this.read();
    const idx = all.findIndex(r => r.id === id);
    if (idx < 0) return;
    const next = { ...all[idx], ...patch, updatedAt: new Date().toISOString() };
    all[idx] = next;
    this.write(all);
    return next;
  }

  // ====== Seed inicial de Reports (opcional) ======
  private seed() {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    const mkDate = (d: Date) =>
      `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}:00.000Z`;

    const base: Omit<Report, 'id' | 'createdAt' | 'updatedAt'>[] = [
      { name: 'Depot Throughput',  owner: 'Helena Costa',  form: 'Depot' },
      { name: 'Field Visits',      owner: 'Ana Souza',     form: 'Visits' },
      { name: 'Ops Incidents',     owner: 'Rafael Torres', form: 'Ops' },
      { name: 'Warehouse Cycle',   owner: 'Mark Chen',     form: 'Warehouse' },
      { name: 'RMA Tracking',      owner: 'Victor Hugo',   form: 'RMA' },
    ];

    const seeded: Report[] = base.map((b, i) => {
      const created = new Date(now.getTime() - (i + 7) * 24 * 60 * 60 * 1000);
      const updated = new Date(now.getTime() - (i + 1) * 24 * 60 * 60 * 1000);
      const id =
        (globalThis as any).crypto?.randomUUID
          ? (globalThis as any).crypto.randomUUID()
          : String(Date.now() + i);

      return {
        id,
        name: b.name,
        owner: b.owner,
        form: b.form,
        createdAt: mkDate(created),
        updatedAt: mkDate(updated),
      };
    });

    this.write(seeded);
  }

  // ====== Persistência de Entries (por report) ======
  private entriesWrite(map: Record<string, Entry[]>) {
    localStorage.setItem(KEY_ENTRIES, JSON.stringify(map));
  }
  private entriesRead(): Record<string, Entry[]> {
    try {
      return JSON.parse(localStorage.getItem(KEY_ENTRIES) || '{}') as Record<string, Entry[]>;
    } catch {
      return {};
    }
  }

  /** Retorna as entradas de um report; se não existirem, gera mocks e persiste */
  entriesFor(reportId: string): Entry[] {
    const all = this.entriesRead();
    if (!all[reportId]) {
      all[reportId] = this.seedEntries(reportId);
      this.entriesWrite(all);
    }
    return all[reportId];
  }

  /** Gera 176 entradas mockadas para o report */
  private seedEntries(reportId: string): Entry[] {
    const out: Entry[] = [];
    const emails = [
      'michaelsnow@zenduit.com',
      'joao@empresa.com',
      'maria@company.io',
      'ops@corp.com',
      'driver@fleet.dev',
    ];
    const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
    const miles = () => `${rand(30, 800)}.${rand(0, 99).toString().padStart(2, '0')} miles`;
    const time = () => `${rand(1, 12)}:${rand(0, 59).toString().padStart(2, '0')} ${Math.random() > 0.5 ? 'AM' : 'PM'}`;
    const date = (d: Date) => {
      const mm = (d.getMonth() + 1).toString().padStart(2, '0');
      const dd = d.getDate().toString().padStart(2, '0');
      return `${d.getFullYear()}-${mm}-${dd}`;
    };

    for (let i = 0; i < 176; i++) {
      const base = new Date(2020, 11, 20); // 2020-12-20
      base.setDate(base.getDate() - i);
      out.push({
        id: `${Date.now()}_${reportId}_${i}`,
        reportId,
        tripDate: date(base),
        startTime: time(),
        question3: ['b131', 'as7893', 'd782', '12da', '45kfd54'][rand(0, 4)],
        vehicleId: ['f6282', 'b1567', '123kdasd', 'dgh6764'][rand(0, 3)],
        odoStart: miles(),
        odoEnd: miles(),
        email: emails[rand(0, emails.length - 1)],
        submitTime: `${date(base)} ${time()}`,
      });
    }
    return out;
  }
}
