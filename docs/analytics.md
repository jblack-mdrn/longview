# Custom analytics events

Enable analytics in Publishing settings, then publish or republish the site.
Replit supplies the tracker on the published site; no tracking script, ID, or
analytics credentials need to be added to the application.

| Event | Properties | Meaning |
| --- | --- | --- |
| `navigation_clicked` | `section`, `location` | Header navigation selected; location is desktop or mobile. |
| `cta_clicked` | `section`, `location` | A hero button selected; section is about or contact. |
| `contact_form_started` | `location` | First contact form edit, once per component mount. A direct autofilled submission also counts as a start. |
| `contact_form_submitted` | `location` | A valid native form submission attempted, not confirmed delivery. |
| `email_clicked` | `location` | Contact email link clicked, not confirmation an email was sent. |
| `partner_website_clicked` | `partner`, `location` | Partner link clicked; partner is its one-based position in the displayed list. |

The native Formspree POST and browser validation are unchanged. Submission
tracking is best effort because the browser leaves the site for Formspree;
it must not be interpreted as confirmed receipt or email delivery.

No form values, names, email addresses, messages, or destination URLs are sent
as custom event properties. Pageviews are handled automatically by Replit.
Tracking is a safe no-op in development when the tracker is absent, and
tracking errors do not stop navigation or submission.
