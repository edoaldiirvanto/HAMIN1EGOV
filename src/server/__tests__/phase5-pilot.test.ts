import { describe, it, expect } from 'vitest';
import { createHelpdeskTicket, evaluateGoNoGo, PILOT_LOCATIONS } from '../pilot';

describe('Phase 5 Pilot Management, Helpdesk & Go/No-Go', () => {
  it('marks initial synthetic pilot location transparently', () => {
    expect(PILOT_LOCATIONS[0].isSyntheticTest).toBe(true);
    expect(PILOT_LOCATIONS[0].status).toBe('PROPOSED');
  });

  it('creates helpdesk ticket with OPEN status and HD-YYYYMMDD-XXX format', () => {
    const ticket = createHelpdeskTicket(
      'usr-cit-01',
      'KESULITAN_PENGGUNAAN',
      'Kesulitan mengunggah file PDF dari kamera HP',
      'MEDIUM',
      'vil-pilot-a'
    );
    expect(ticket.ticketNumber).toMatch(/^HD-\d{8}-\d{3}$/);
    expect(ticket.status).toBe('OPEN');
  });

  it('evaluates Go/No-Go honestly based on DB and institutional approval', () => {
    expect(
      evaluateGoNoGo({
        securityPassed: false,
        buildPassed: true,
        dbConnected: true,
        institutionalApproval: true,
      })
    ).toBe('NO_GO');

    expect(
      evaluateGoNoGo({
        securityPassed: true,
        buildPassed: true,
        dbConnected: false,
        institutionalApproval: false,
      })
    ).toBe('HOLD');

    expect(
      evaluateGoNoGo({
        securityPassed: true,
        buildPassed: true,
        dbConnected: true,
        institutionalApproval: true,
      })
    ).toBe('GO');
  });
});
