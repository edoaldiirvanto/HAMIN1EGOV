export type NotificationEvent =
  | 'APPLICATION_SUBMITTED'
  | 'REVISION_REQUESTED'
  | 'APPLICATION_RESUBMITTED'
  | 'APPLICATION_APPROVED'
  | 'APPLICATION_COMPLETED';

export interface InternalNotification {
  id: string;
  recipientUserId: string;
  applicationId: string;
  event: NotificationEvent;
  title: string;
  message: string;
  deliveryStatus: 'SENT_INTERNAL' | 'READ';
  createdAt: string;
}

export const INTERNAL_NOTIFICATIONS: InternalNotification[] = [];

export function createInternalNotification(
  recipientUserId: string,
  applicationId: string,
  event: NotificationEvent,
  title: string,
  message: string
): InternalNotification {
  const notif: InternalNotification = {
    id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    recipientUserId,
    applicationId,
    event,
    title,
    message,
    deliveryStatus: 'SENT_INTERNAL',
    createdAt: new Date().toISOString(),
  };
  INTERNAL_NOTIFICATIONS.unshift(notif);
  return notif;
}
