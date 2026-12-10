export type PilotStatus =
  | 'NOT_SELECTED'
  | 'PROPOSED'
  | 'PENDING_APPROVAL'
  | 'APPROVED'
  | 'ACTIVE_PILOT'
  | 'SUSPENDED'
  | 'COMPLETED';

export interface PilotLocation {
  id: string;
  provinceName: string;
  regencyName: string;
  districtName: string;
  villageName: string;
  status: PilotStatus;
  picName: string;
  plannedStartDate?: string;
  actualActivationDate?: string;
  trainingCompleted: boolean;
  deviceReady: boolean;
  internetReady: boolean;
  isSyntheticTest: boolean;
}

export type TicketStatus =
  | 'OPEN'
  | 'TRIAGED'
  | 'IN_PROGRESS'
  | 'WAITING_INFORMATION'
  | 'RESOLVED'
  | 'CLOSED';

export interface HelpdeskTicket {
  id: string;
  ticketNumber: string;
  reporterUserId: string;
  villageId?: string;
  category:
    | 'BUG_APLIKASI'
    | 'KESULITAN_PENGGUNAAN'
    | 'MASALAH_AKUN'
    | 'MASALAH_JARINGAN'
    | 'MASALAH_DOKUMEN'
    | 'MASALAH_WORKFLOW'
    | 'MASALAH_AKSES'
    | 'PERMINTAAN_FITUR';
  description: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  status: TicketStatus;
  createdAt: string;
}

export const PILOT_LOCATIONS: PilotLocation[] = [
  {
    id: 'pilot-synth-01',
    provinceName: 'Provinsi Lampung',
    regencyName: 'Kabupaten Pilot Pemda',
    districtName: 'Kecamatan Pilot Satu',
    villageName: 'Desa Pilot A',
    status: 'PROPOSED',
    picName: 'Calon PIC (Data Pengujian)',
    trainingCompleted: false,
    deviceReady: true,
    internetReady: true,
    isSyntheticTest: true,
  },
];

export const HELPDESK_TICKETS: HelpdeskTicket[] = [];

export function createHelpdeskTicket(
  reporterUserId: string,
  category: HelpdeskTicket['category'],
  description: string,
  priority: HelpdeskTicket['priority'] = 'MEDIUM',
  villageId?: string
): HelpdeskTicket {
  const ticket: HelpdeskTicket = {
    id: `tkt-${Date.now()}`,
    ticketNumber: `HD-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${String(
      HELPDESK_TICKETS.length + 1
    ).padStart(3, '0')}`,
    reporterUserId,
    villageId,
    category,
    description,
    priority,
    status: 'OPEN',
    createdAt: new Date().toISOString(),
  };
  HELPDESK_TICKETS.unshift(ticket);
  return ticket;
}

export type GoNoGoDecision = 'GO' | 'GO_WITH_CONDITIONS' | 'HOLD' | 'NO_GO';

export function evaluateGoNoGo(criteria: {
  securityPassed: boolean;
  buildPassed: boolean;
  dbConnected: boolean;
  institutionalApproval: boolean;
}): GoNoGoDecision {
  if (!criteria.securityPassed || !criteria.buildPassed) return 'NO_GO';
  if (!criteria.dbConnected || !criteria.institutionalApproval) return 'HOLD';
  return 'GO';
}
