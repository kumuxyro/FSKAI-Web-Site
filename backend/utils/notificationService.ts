export interface AdmissionNotificationPayload {
  applicationId: string;
  studentFullName: string;
  email: string;
  whatsappNumber: string;
  interestedProgram: string;
  preferredLocation: string;
  submittedAt: string;
}

export interface NotificationDeliveryResult {
  emailSent: boolean;
  whatsappSent: boolean;
  note: string;
}

/**
 * Optional notification dispatcher for Email / WhatsApp webhooks.
 * - Never claims delivery succeeded unless a configured provider returns HTTP 2xx.
 * - Never throws: a notification failure must never discard a saved admission application.
 */
export async function dispatchAdmissionNotifications(
  payload: AdmissionNotificationPayload
): Promise<NotificationDeliveryResult> {
  let emailSent = false;
  let whatsappSent = false;
  const notes: string[] = [];

  const emailWebhookUrl = process.env.ADMISSION_EMAIL_WEBHOOK_URL?.trim();
  const emailWebhookToken = process.env.ADMISSION_EMAIL_WEBHOOK_TOKEN?.trim();

  if (emailWebhookUrl && /^https:\/\//i.test(emailWebhookUrl)) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(emailWebhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(emailWebhookToken ? { Authorization: `Bearer ${emailWebhookToken}` } : {}),
        },
        body: JSON.stringify({
          channel: 'email',
          to: payload.email,
          subject: `FSKAI Admission Application Received (${payload.applicationId})`,
          applicationId: payload.applicationId,
          studentFullName: payload.studentFullName,
          interestedProgram: payload.interestedProgram,
          preferredLocation: payload.preferredLocation,
          submittedAt: payload.submittedAt,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (res.ok) {
        emailSent = true;
      } else {
        notes.push(`Email provider responded with status ${res.status}`);
      }
    } catch {
      notes.push('Email notification service unreachable');
    }
  }

  const whatsappWebhookUrl = process.env.ADMISSION_WHATSAPP_WEBHOOK_URL?.trim();
  const whatsappWebhookToken = process.env.ADMISSION_WHATSAPP_WEBHOOK_TOKEN?.trim();

  if (whatsappWebhookUrl && /^https:\/\//i.test(whatsappWebhookUrl)) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(whatsappWebhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(whatsappWebhookToken ? { Authorization: `Bearer ${whatsappWebhookToken}` } : {}),
        },
        body: JSON.stringify({
          channel: 'whatsapp',
          to: payload.whatsappNumber,
          applicationId: payload.applicationId,
          studentFullName: payload.studentFullName,
          interestedProgram: payload.interestedProgram,
          preferredLocation: payload.preferredLocation,
          submittedAt: payload.submittedAt,
        }),
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (res.ok) {
        whatsappSent = true;
      } else {
        notes.push(`WhatsApp provider responded with status ${res.status}`);
      }
    } catch {
      notes.push('WhatsApp notification service unreachable');
    }
  }

  if (!emailWebhookUrl && !whatsappWebhookUrl) {
    return {
      emailSent: false,
      whatsappSent: false,
      note: '',
    };
  }

  return {
    emailSent,
    whatsappSent,
    note: notes.join('; '),
  };
}
