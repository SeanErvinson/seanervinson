---
layout: ../../../layouts/AppPage.astro
title: 'Divy Privacy Policy'
lastUpdated: '20 December 2026'
---

Divy is an app for splitting shared expenses, built and operated by Sean Ervinson. This policy explains what personal information Divy collects, who can see it, and what happens to it.

We have adopted the Australian Privacy Principles (APPs) contained in the Privacy Act 1988 (Cth) (the Privacy Act). The APPs govern the way in which we collect, use, disclose, store, secure and dispose of your Personal Information. A copy of the Australian Privacy Principles may be obtained from the website of The Office of the Australian Information Commissioner at [https://www.oaic.gov.au/](https://www.oaic.gov.au/).

This policy covers the Divy mobile app and the server it talks to.

## What we collect

- **Account information from Google.** You sign in with a Google account. Sign-in is handled by Google's Firebase Authentication, which gives us your name, your email address, a link to your Google profile picture and an account identifier. These details are saved the first time you sign in and are not updated afterwards. Divy never receives your Google password.
- **The expenses you record.** The Spaces you create or belong to, with their name, description, colour and emoji; each expense's title, description, amount, date, who paid and its line items; how each expense is split and what each person's share is; and payments, with their amount, date, an optional note, and who paid whom. When a payment is edited, flagged or restored, Divy records who did it, when, and the old and new amount. Divy calculates the balance between each pair of people from these. Records also note which account created or last changed them.
- **Your friends.** The friend requests you send and receive, whether they were accepted, and who your friends are.
- **People who don't use Divy.** The names you give participants, which are placeholders for people who don't have the app, and the account a participant is later linked to.
- **Payment details.** If you add them, your PayID, or your BSB, account number and account name, with a label you choose and which one you prefer to be paid into.
- **Your settings.** Your preferred currency is stored with your account. The app keeps your sign-in session, your light or dark appearance setting and your language setting on your phone.

Divy does not collect your phone number, postal address, date of birth or location, and does not access your contacts, camera, photos or microphone. It never asks for card details. It contains no analytics, advertising or crash-reporting software, and it does not track you across other apps or websites. Divy does not currently send push notifications.

Our server does not store your IP address. It uses it only briefly, in memory, to limit how often signed-out requests can be made.

## People who don't use Divy

You can include someone who doesn't have the app in an expense by adding them as a participant. A participant has only a name, entered by you, and it appears in the expenses you include them in. Only add someone with their agreement.

If someone has added you as a participant and you want your name removed, email [iou.asean.dev@gmail.com](mailto:iou.asean.dev@gmail.com).

## Who can see your information

Nothing in Divy is public. There are no public profiles and no way to search for people. To send you a friend request, someone has to know the email address you use for Divy.

Your friends, the people who share a Space with you, and the people in an expense with you can see your name, your email address and the link to your Google profile picture.

Members of a Space can see its expenses and payments, who is in it, and each member's balance. That includes each payment's history: who edited, flagged, restored or deleted it, and when. An expense that isn't in a Space can be seen by the person who paid it and the people it is split with.

Your payment details are shown to a friend or a member of a shared Space only while that person owes you money, so that they know where to pay you.

When someone sends you a friend request, Divy emails you their name.

## Why we collect it

Divy uses your Personal Information only to:

- sign you in and keep you signed in;
- show you your Spaces, expenses, payments and balances, and show your part in them to the people you share them with;
- calculate who owes whom;
- show people who owe you where to pay you;
- tell you by email when someone sends you a friend request; and
- protect the service against abuse, through rate limiting.

We do not use your information for advertising, profiling or market research, and we do not sell, rent or trade it. The friend request email is the only email Divy sends, and there is no mailing list. If you write to us, we reply by email.

## Payments

Divy keeps a record of what people owe each other. It does not process payments, and it never moves, holds or collects money. The payment details you save are only displayed, and money is paid directly between people, outside the app.

## Sensitive Information

Sensitive information is defined in the Privacy Act to include information or opinion about such things as an individual's racial or ethnic origin, political opinions, membership of a political association, religious or philosophical beliefs, membership of a trade union or other professional body, criminal record or health information.

Divy does not ask for sensitive information and has no field designed to hold it. Please do not put it into names, descriptions, notes or other free-text fields.

## Disclosure of Personal Information

We do not sell, rent or trade your Personal Information. Apart from the people you share it with, as described above, it is disclosed only to the service providers Divy runs on, and only so that the service can run:

- **Google Firebase Authentication** handles sign-in and holds your sign-in account: your name, email address, profile picture link, and when you signed in. Google also provides Sign in with Google.
- **Resend** delivers friend request emails, so it receives the recipient's name and email address and the sender's name.
- **Cloudflare** sits in front of our server. Every request from the app passes through Cloudflare, together with standard connection information such as your IP address.
- **DigitalOcean** runs our server, in Australia.
- **Neon** provides the PostgreSQL database, in Sydney, in which accounts, expenses, payments and payment details are stored.

Your Personal Information may also be disclosed where you consent to the disclosure, or where we are required or authorised by law.

## Overseas disclosure

Our server and database are in Australia. Google and Resend process information in the United States, and Cloudflare operates a global network, so some of your Personal Information, including your name, your email address and the content of friend request emails, is likely to be processed overseas.

## Security of Personal Information

All traffic between the app and our server is encrypted with HTTPS. Every request carries a sign-in token that our server checks, and a Space or expense is only ever returned to the people who are part of it. Requests are rate limited.

Your information is held on infrastructure operated by the service providers above, who apply their own security controls. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.

## How long we keep it

Your account is kept until you delete it. Expenses, payments and balances are kept indefinitely, including after someone leaves a Space or deletes their account, because other people's balances depend on them.

When you delete an expense or a Space, it disappears from the app but is kept in our database, marked as deleted. A deleted payment stays in the app, marked as deleted, so everyone involved can see what happened to it. Payment details you remove are erased straight away. Divy does not currently delete or archive anything automatically.

<h2 id="delete-account">Deleting your account</h2>

You can delete your Divy account at any time.

- **In the app.** Open Account, choose Delete account and type DELETE to confirm. The account is deleted straight away.
- **Without the app.** Email [iou.asean.dev@gmail.com](mailto:iou.asean.dev@gmail.com) from the email address your account uses. We will reply to confirm the request, and complete the deletion within 30 days.

Deleting your account erases:

- your name, which is replaced with "Deleted user";
- your email address and profile picture link;
- your saved payment details; and
- your sign-in account with Google Firebase.

Expenses, payments and balances you shared with other people stay with them, shown as "Deleted user", because their balances depend on them. Settle up any balances before you delete your account.

Deletion cannot be undone. Signing in again with the same Google account starts a new, empty account.

## Access to and correction of your Personal Information

You can see your Spaces, expenses, payments and balances in the app, and you can export a Space's expenses, or a single expense, as a CSV file. The app has no way to edit your name, so to request a copy of what we hold, or to correct it, email [iou.asean.dev@gmail.com](mailto:iou.asean.dev@gmail.com). There is no charge.

Your name comes from Google when you first sign in and is not updated afterwards, so changing it in your Google account does not change it in Divy. Email us and we will correct it.

In order to protect your Personal Information we may ask you to confirm your identity, usually by writing from the email address your account uses, before we act on a request.

## Children

You must be at least 16 to use Divy. Divy is not intended for anyone under 16, and we do not knowingly hold their information. If you believe we hold information about someone under 16, email us and we will delete their account, or remove their name if they were added as a participant.

## Policy Updates

This policy may change from time to time. The current version is always published at this address, and the date at the top of the page shows when it last changed.

## Privacy Policy Complaints and Enquiries

If you have any queries or complaints about our Privacy Policy please contact us at:

- Melbourne, Victoria, Australia
- [iou.asean.dev@gmail.com](mailto:iou.asean.dev@gmail.com)

If you are not satisfied with our response, you may complain to the Office of the Australian Information Commissioner at [https://www.oaic.gov.au/privacy/privacy-complaints](https://www.oaic.gov.au/privacy/privacy-complaints).
