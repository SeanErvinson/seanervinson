---
layout: ../../../layouts/AppPage.astro
title: 'okitrack Privacy Policy'
lastUpdated: '21 September 2026'
back:
  href: /apps/okitrack
  label: 'okitrack'
---

okitrack is a time tracker built and operated by Sean Ervinson. This policy explains what personal information okitrack collects, why it collects it, and what happens to it.

We have adopted the Australian Privacy Principles (APPs) contained in the Privacy Act 1988 (Cth) (the Privacy Act). The APPs govern the way in which we collect, use, disclose, store, secure and dispose of your Personal Information. A copy of the Australian Privacy Principles may be obtained from the website of The Office of the Australian Information Commissioner at [https://www.oaic.gov.au/](https://www.oaic.gov.au/).

This policy covers the okitrack web application.

## What we collect

- **Account information from Google.** Signing in with a Google account is the only way into okitrack. When you sign in, Google provides your name, your email address, whether Google has verified that address, a link to your Google profile picture, and your Google account identifier. okitrack also stores the access and refresh tokens Google issues so that your session can be maintained. okitrack never receives or stores your Google password.
- **Session records.** Each time you sign in, okitrack records the IP address and the browser user-agent string of the device you signed in from, together with when the session was created and when it expires. These keep you signed in and help detect abuse of the service.
- **Your time zone.** Your browser reports its IANA time zone, for example `Australia/Melbourne`. okitrack stores this on your account and also records it against each individual time entry, so hours are always shown in the zone they were worked in. A time zone indicates roughly which part of the world you are in. It is not a precise location, and okitrack does not request or use GPS or any other location service.
- **The work you record.** The names you give your clients, projects and jobs; the start and finish time of every time entry; and the optional note attached to an entry, up to 500 characters. This content is yours and is only ever shown back to you.
- **Preferences stored in your browser.** okitrack saves two items in your browser's local storage: `okitrack-preferences`, holding the job you last tracked against and your history filters, and `okitrack-theme`, holding your light or dark setting. These stay on your device, are never sent to us, and okitrack works correctly without them.

okitrack does not collect your phone number, your postal address, your date of birth, or any payment details. It has no file upload, and it does not use your camera or microphone.

## Information about other people

When you name a client, a project or a job, you may be entering the name of another person or business. okitrack stores that text exactly as you typed it and uses it for nothing other than displaying your own records back to you.

You are responsible for the information you record about other people. Please do not put sensitive information into a client, project or job name, or into an entry note. okitrack has no need for it.

## Why we collect it

okitrack uses your Personal Information only to:

- sign you in and keep you signed in;
- store the hours you record and display them back to you;
- show times correctly in the zone they were worked in;
- produce the CSV export you download; and
- protect the service against abuse, through rate limiting.

okitrack does not use your information for advertising, profiling or market research, and does not sell, rent or trade it. okitrack sends no email of any kind, so there is no mailing list to unsubscribe from.

## Sensitive Information

Sensitive information is defined in the Privacy Act to include information or opinion about such things as an individual's racial or ethnic origin, political opinions, membership of a political association, religious or philosophical beliefs, membership of a trade union or other professional body, criminal record or health information.

okitrack does not ask for sensitive information and has no field designed to hold it. The only free-text fields are client, project and job names and entry notes, and they should not be used for it.

## Cookies and tracking

okitrack sets one cookie: the session cookie that keeps you signed in. It is essential to the service and cannot be switched off while you are using it.

There is no analytics package, no advertising network, no tracking pixel and no third-party cookie anywhere in okitrack. Nothing measures how you use the app.

## Disclosure of Personal Information

okitrack does not sell, rent or trade your Personal Information. It is disclosed to three service providers, and only so that the service can run:

- **Cloudflare** hosts and serves the application. Every request passes through Cloudflare, which keeps its own request logs and performance traces containing the address requested and standard connection information such as your IP address.
- **Neon** provides the PostgreSQL database in which everything described above is stored.
- **Google** provides sign-in, and so necessarily knows when you sign in to okitrack.

Two further points about Google are worth stating plainly:

- okitrack loads its typeface from Google Fonts, so your browser contacts Google on every page view and Google receives your IP address as part of that request.
- The sign-in page uses Google One Tap, which loads a Google script into your browser before you have signed in. Google therefore receives your IP address even if you never sign in.

Your Personal Information may also be disclosed where you consent to the disclosure, or where we are required or authorised by law.

## Overseas disclosure

Cloudflare, Neon and Google are global providers operating infrastructure outside Australia. Your Personal Information is likely to be stored and processed overseas, including in the United States.

## Security of Personal Information

All traffic to okitrack is served over HTTPS. Sessions are managed with cookies and expire automatically. Every database query is scoped to the signed-in account, so one person's records cannot be returned to another. Sign-in attempts are rate limited.

Your data is held on infrastructure operated by Cloudflare and Neon, who apply their own security controls. No method of transmission or storage is completely secure, and okitrack cannot guarantee absolute security.

## How long we keep it

Your account and everything in it is kept for as long as the account exists. okitrack does not currently run any automatic deletion or archiving, so records remain in the database until the account is deleted. This includes expired session records and the IP addresses attached to them.

You can delete an individual time entry at any time from within the app. Deleting an entry removes it permanently and it cannot be recovered.

## Access to your Personal Information

You can see everything okitrack holds about your work inside the app, and you can export your time entries to a CSV file at any time from the History screen.

To request a copy of your account information, to correct it, or to delete your account, email [iou.asean.dev@gmail.com](mailto:iou.asean.dev@gmail.com).

Deleting your account removes everything: the account record, your sessions, the Google tokens okitrack holds, and every client, project, job and time entry you created. Deletion requests are completed within 30 days and cannot be undone. There is no charge for any of this.

In order to protect your Personal Information we may ask you to confirm your identity, usually by writing from the email address the account is registered to, before we act on a request.

## Maintaining the quality of your Personal Information

Most of what okitrack holds is entered by you and can be changed by you at any time. The name, email address and profile picture on your account come from Google and refresh from Google when you sign in, so correcting them in your Google account corrects them in okitrack.

## Policy Updates

This policy may change from time to time. The current version is always published at this address, and the date at the top of the page shows when it last changed.

## Privacy Policy Complaints and Enquiries

If you have any queries or complaints about our Privacy Policy please contact us at:

- Melbourne, Victoria, Australia
- [iou.asean.dev@gmail.com](mailto:iou.asean.dev@gmail.com)

If you are not satisfied with our response, you may complain to the Office of the Australian Information Commissioner at [https://www.oaic.gov.au/privacy/privacy-complaints](https://www.oaic.gov.au/privacy/privacy-complaints).
