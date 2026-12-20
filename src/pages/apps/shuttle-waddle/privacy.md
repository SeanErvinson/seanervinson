---
layout: ../../../layouts/AppPage.astro
title: 'Shuttle Waddle Privacy Policy'
lastUpdated: '20 October 2026'
back:
  href: /apps/shuttle-waddle
  label: 'Shuttle Waddle'
---

Shuttle Waddle is an app for running social badminton clubs, built and operated by Sean Ervinson. This policy explains what personal information Shuttle Waddle collects, who can see it, and what happens to it.

We have adopted the Australian Privacy Principles (APPs) contained in the Privacy Act 1988 (Cth) (the Privacy Act). The APPs govern the way in which we collect, use, disclose, store, secure and dispose of your Personal Information. A copy of the Australian Privacy Principles may be obtained from the website of The Office of the Australian Information Commissioner at [https://www.oaic.gov.au/](https://www.oaic.gov.au/).

This policy covers the Shuttle Waddle app for Android and iPhone, and the server it talks to.

## What we collect

- **Account information.** You sign in with Google or, on iPhone, with Apple. Sign-in is handled by Google's Firebase Authentication, which gives us your name, your email address and an account identifier, plus a link to your profile picture if you sign in with Google. If your account has no name, we use the part of your email address before the @. If you use Apple's Hide My Email, we receive Apple's relay address rather than your own. These details are saved the first time you sign in and are not updated afterwards. Shuttle Waddle never receives your Google or Apple password.
- **Your club activity.** The clubs you belong to, your role in each and when you joined or left; your replies to sessions and whether you attended; the matches you play, their scores and who accepted them; your rating and every change to it; and the payment records for sessions you attended, meaning the amount owed and when it was marked paid. Records also note which account created or last changed them.
- **What club admins enter.** Club names, session venues, courts and notes, reasons for cancelling a session, the items, amounts and notes of extra costs, and team names. Some of these may mention people.
- **Your notification token.** If you allow notifications, your phone's push token is stored against your account so we can tell you when someone wants to play a match with you. Signing out removes it.
- **Information kept on your phone.** The app keeps your sign-in session, the last club you opened, your light or dark appearance setting, and any Quick match in progress. A Quick match never reaches our server and works without signing in.
- **Voice commands.** The scoreboard can listen for spoken commands such as "red point". This stays off until you turn it on, which is when the app asks for microphone and speech recognition permission. Recognition happens entirely on your phone, so your voice never leaves the device. The app receives only the recognised words, uses them to change the score and keeps nothing.
- **App updates.** Each time it starts, the app checks Expo's update service for a newer version, sending its platform, its version, the update it is running and a random identifier for that installation.

Signing in with an email address and password is only for accounts we create for app store review and testing. Nobody can sign up that way.

Shuttle Waddle does not collect your phone number, postal address, date of birth or location, and does not access your contacts, camera or photos. It contains no analytics, advertising or crash-reporting software, and it does not track you across other apps or websites. Our server does not store your IP address; it uses it only briefly, in memory, to limit how often signed-out requests can be made.

## People who are not using the app

A club admin can add someone who does not have the app as a placeholder player, so they can still play matches and share session costs. A placeholder has only a name, entered by the admin. Their matches, rating, attendance and the amounts they owe are recorded and shown to the club like anyone else's, and their name can appear in notifications sent to other members.

Admins should only add someone with that person's agreement, and for anyone under 18, with the agreement of a parent or guardian. The person a placeholder stands for can later claim it with an invite code from the club, and it becomes part of their own account.

If you have been added to a club without an account and want your name removed, ask the club's admin or email [iou.asean.dev@gmail.com](mailto:iou.asean.dev@gmail.com). We will replace your name with "Deleted player" within 30 days. As with account deletion, the club's match and payment history stays.

## Who can see your information

Nothing in Shuttle Waddle is public. There are no public profiles, no search across clubs and no leaderboards. What you do in a club is visible to that club's members and to nobody else.

Members of a club you belong to can see:

- your name, rating, role and when you joined;
- your replies to the club's sessions and whether you attended;
- the matches you played in the club, their scores and how your rating changed; and
- your wins and losses in that club.

Your rating is a single number shared by all your clubs, so members of one club see a rating that also reflects matches you played elsewhere, though not the matches themselves. If you leave a club or are removed from it, your past activity stays in the club's history and remains visible to its members.

Admins and owners of a club can also see what each member owes and has paid. When they look at unpaid amounts, their app also receives members' email addresses so the list can be searched by email; it does not display them.

The link to your Google profile picture is included in the information other members' apps receive, although the app does not currently display it.

Match notifications include people's names, for example "Sam wants to play", and may appear on a phone's lock screen.

## Why we collect it

Shuttle Waddle uses your Personal Information only to:

- sign you in and keep you signed in;
- show you your clubs, sessions, matches and payments, and show your part in them to the other members of those clubs;
- split session costs and keep track of who owes what;
- keep scores and calculate ratings;
- send match notifications, if you allow them; and
- protect the service against abuse, through rate limiting.

We do not use your information for advertising, profiling or market research, and we do not sell, rent or trade it. Shuttle Waddle sends no marketing email. If you write to us, we reply by email.

## Payments

Shuttle Waddle keeps a record of what members owe for sessions. It does not process payments, and it never asks for or stores card or bank details. Members pay their club admin directly, outside the app, and the admin marks the amount as paid.

## Sensitive Information

Sensitive information is defined in the Privacy Act to include information or opinion about such things as an individual's racial or ethnic origin, political opinions, membership of a political association, religious or philosophical beliefs, membership of a trade union or other professional body, criminal record or health information.

Shuttle Waddle does not ask for sensitive information and has no field designed to hold it. Please do not put it into names, notes or other free-text fields.

## Disclosure of Personal Information

We do not sell, rent or trade your Personal Information. Apart from the members of your clubs, as described above, it is disclosed only to the service providers Shuttle Waddle runs on, and only so that the service can run:

- **Google Firebase Authentication** handles sign-in and holds your sign-in account: your name, email address, profile picture link, how you signed in and when. Google also provides Sign in with Google.
- **Apple** provides Sign in with Apple and delivers notifications to iPhones through its Apple Push Notification service.
- **Google Firebase Cloud Messaging** delivers notifications to Android phones, and gives your phone a token and an installation identifier to do so.
- **Expo** relays notifications from our server to Apple and Google, so it handles their text, and provides the app's update service.
- **Cloudflare** sits in front of our server. Every request from the app passes through Cloudflare, together with standard connection information such as your IP address.
- **DigitalOcean** runs our server, in Australia.
- **Neon** provides the PostgreSQL database, in Sydney, in which accounts and club information are stored.
- **Google Forms** receives account deletion requests made without the app.

Your Personal Information may also be disclosed where you consent to the disclosure, or where we are required or authorised by law.

## Overseas disclosure

Our server and database are in Australia. Google, Apple and Expo process information in the United States, and Cloudflare operates a global network, so some of your Personal Information, including your name, your email address and the text of notifications, is likely to be processed overseas.

## Security of Personal Information

All traffic between the app and our server is encrypted with HTTPS. Every request carries a sign-in token that our server checks, and a club's information is only ever returned to that club's members; to anyone else, the club appears not to exist. Requests are rate limited.

Your information is held on infrastructure operated by the service providers above, who apply their own security controls. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.

## How long we keep it

Your account is kept until you delete it. Club history is kept indefinitely, including after a member leaves or deletes their account, because other members' scores, ratings and balances depend on it. A club that is deleted disappears from the app, but its records are kept. Shuttle Waddle does not currently delete or archive anything automatically.

<h2 id="delete-account">Deleting your account</h2>

You can delete your Shuttle Waddle account at any time.

- **In the app.** Open the Profile tab, choose Delete account and type DELETE to confirm. The account is deleted straight away. If you signed in with Apple on an iPhone, the app also revokes Shuttle Waddle's Sign in with Apple access, and Apple asks you to confirm.
- **Without the app.** Fill in the [account deletion request form](https://docs.google.com/forms/d/e/1FAIpQLSfTIJDUnd_8QHbjP9YbHOIE0D1igCXDIC-t3Qgw_C51RPROdQ/viewform) with the email address your account uses. We will reply to that address to confirm the request, and complete the deletion within 30 days. If you signed in with Apple, you can also stop using Sign in with Apple for Shuttle Waddle from your Apple Account settings.

Deleting your account erases:

- your name, which is replaced with "Deleted player";
- your email address and profile picture link;
- your notification token;
- your replies to sessions that have not happened yet; and
- your sign-in account with Google Firebase.

Your past matches, results, rating history, attendance and payment records stay with your clubs, shown as "Deleted player", because other members' scores, ratings and balances depend on them. We also keep the internal identifier of the deleted account, so that a sign-in issued before the deletion is refused.

If you are the last owner of a club, it passes to its longest-standing admin who still has an account or, if there is none, to its longest-standing member who does. If nobody left in the club has an account, the club is deleted: it disappears from the app and its records are kept.

Deletion cannot be undone. Signing in again with the same Google or Apple account starts a new, empty account.

## Access to and correction of your Personal Information

You can see your clubs, matches, rating and payments in the app. The app has no way to edit your name or export your information, so to request a copy of what we hold, or to correct it, email [iou.asean.dev@gmail.com](mailto:iou.asean.dev@gmail.com). There is no charge.

Your name comes from Google or Apple when you first sign in and is not updated afterwards, so changing it in your Google or Apple account does not change it in Shuttle Waddle. Email us and we will correct it.

In order to protect your Personal Information we may ask you to confirm your identity, usually by writing from the email address your account uses, before we act on a request.

## Children

You must be at least 13 to use Shuttle Waddle, and anyone under 18 needs the permission of a parent or guardian. Shuttle Waddle is not intended for children under 13, and we do not knowingly hold their information. If you believe we hold information about a child under 13, email us and we will delete their account, or remove their name if they were added as a placeholder player.

## Policy Updates

This policy may change from time to time. The current version is always published at this address, and the date at the top of the page shows when it last changed.

## Privacy Policy Complaints and Enquiries

If you have any queries or complaints about our Privacy Policy please contact us at:

- Melbourne, Victoria, Australia
- [iou.asean.dev@gmail.com](mailto:iou.asean.dev@gmail.com)

If you are not satisfied with our response, you may complain to the Office of the Australian Information Commissioner at [https://www.oaic.gov.au/privacy/privacy-complaints](https://www.oaic.gov.au/privacy/privacy-complaints).
