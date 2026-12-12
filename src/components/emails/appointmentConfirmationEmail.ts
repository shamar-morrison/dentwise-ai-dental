// Appointment confirmation email as a plain HTML string.
// Route handlers run in the React Server Components environment on Workers,
// where react-dom/server (used by React Email / Resend's `react` option) is
// unavailable, so the email is built as HTML and sent with Resend's `html`.

interface AppointmentConfirmationEmailProps {
  doctorName: string;
  appointmentDate: string;
  appointmentTime: string;
  appointmentType: string;
  duration: string;
  price: string;
}

const escapeHtml = (value: string) =>
  String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const fontFamily =
  "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Oxygen-Sans,Ubuntu,Cantarell,'Helvetica Neue',sans-serif";
const text = "color:#374151;font-size:16px;line-height:26px;margin:16px 0;";
const detailLabel = "color:#6b7280;font-size:14px;font-weight:500;margin:8px 0 4px 0;";
const detailValue = "color:#1f2937;font-size:16px;font-weight:600;margin:0 0 16px 0;";

export function appointmentConfirmationEmailHtml(props: AppointmentConfirmationEmailProps): string {
  const details: [string, string][] = [
    ["Doctor", props.doctorName],
    ["Appointment Type", props.appointmentType],
    ["Date", props.appointmentDate],
    ["Time", props.appointmentTime],
    ["Duration", props.duration],
    ["Cost", props.price],
    ["Location", "Dental Center"],
  ];

  const detailRows = details
    .map(
      ([label, value]) =>
        `<p style="${detailLabel}">${label}</p><p style="${detailValue}">${escapeHtml(value)}</p>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta content="text/html; charset=UTF-8" http-equiv="Content-Type" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </head>
  <body style="background-color:#ffffff;font-family:${fontFamily};margin:0;">
    <div style="display:none;overflow:hidden;line-height:1px;opacity:0;max-height:0;max-width:0;">Your dental appointment has been confirmed</div>
    <table align="center" width="100%" role="presentation" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;margin:0 auto;padding:20px 0 48px;">
      <tbody><tr><td>
        <table align="center" width="100%" role="presentation" cellspacing="0" cellpadding="0" border="0" style="text-align:center;margin-bottom:32px;">
          <tbody><tr><td>
            <img src="https://i.ibb.co.com/tRy6cC2/logo.png" width="50" height="50" alt="DentWise" style="border-radius:8px;display:inline;vertical-align:middle;border:none;" />
            <p style="font-size:20px;font-weight:bold;color:#2563eb;margin:0;display:inline;margin-left:12px;">DentWise</p>
          </td></tr></tbody>
        </table>

        <h1 style="color:#1f2937;font-size:24px;font-weight:bold;text-align:center;margin:30px 0;">Appointment Confirmed! 🦷</h1>

        <p style="${text}">Hi there,</p>
        <p style="${text}">Your dental appointment has been successfully booked. Here are the details:</p>

        <table width="100%" role="presentation" cellspacing="0" cellpadding="0" border="0" style="background-color:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:24px;margin:24px 0;">
          <tbody><tr><td>${detailRows}</td></tr></tbody>
        </table>

        <p style="${text}">Please arrive 15 minutes early for your appointment. If you need to reschedule or cancel, please contact us at least 24 hours in advance.</p>

        <p style="color:#374151;font-size:16px;line-height:26px;margin:32px 0 16px 0;">Best regards,<br />The DentWise Team</p>

        <p style="color:#6b7280;font-size:14px;line-height:24px;margin:16px 0 0 0;text-align:center;">If you have any questions, please contact us at support@dentwise.com</p>
      </td></tr></tbody>
    </table>
  </body>
</html>`;
}
