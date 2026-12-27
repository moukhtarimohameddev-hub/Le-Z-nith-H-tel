export interface ReservationRequestPayload {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomPreference: string;
  guestName: string;
  email: string;
  phone: string;
  message: string;
  locale: string;
}

export interface ContactInquiryPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  locale: string;
}

export interface SubmissionResult {
  status: 'prepared';
  referenceCode: string;
  submittedAt: string;
}

/**
 * Generates a temporary client-side request reference for user tracking.
 * Ready to be connected to a real backend endpoint or hotel CRS API.
 * Note: This does NOT confirm a booking or check live availability.
 */
function buildReference(prefix: string): string {
  const stamp = Date.now().toString(36).toUpperCase().slice(-5);
  return `${prefix}-${stamp}`;
}

export async function submitReservationRequest(
  payload: ReservationRequestPayload
): Promise<SubmissionResult> {
  // Replace with: await fetch('/api/reservations', { method: 'POST', body: JSON.stringify(payload) })
  await new Promise((resolve) => setTimeout(resolve, 350));
  void payload;
  return {
    status: 'prepared',
    referenceCode: buildReference('LZH'),
    submittedAt: new Date().toISOString(),
  };
}

export async function submitContactInquiry(
  payload: ContactInquiryPayload
): Promise<SubmissionResult> {
  // Replace with: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(payload) })
  await new Promise((resolve) => setTimeout(resolve, 350));
  void payload;
  return {
    status: 'prepared',
    referenceCode: buildReference('MSG'),
    submittedAt: new Date().toISOString(),
  };
}
