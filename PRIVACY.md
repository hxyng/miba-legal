> **TEMPLATE, review with qualified legal counsel before publishing. This is not legal advice.**
> Synced with the in-app copy (`src/data/legal.ts`) on 2026-07-04. Remaining placeholders: full

# MIBA Privacy Policy

**Effective date:** July 4, 2026
**App:** MIBA (iOS bundle id `com.miba.outfitapp`)
**Provider:** Huy Nguyen, doing business as "MIBA", a sole proprietorship based in Oklahoma, USA
**Contact:** privacy@mibaapp.com

## 1. Introduction

MIBA is a wardrobe and AI styling app. It helps you catalog your clothing, remove backgrounds from clothing photos, generate "worn look" (ghost-mannequin) renders, plan outfits, and get styling suggestions. This Privacy Policy explains what information MIBA collects, why, how it is processed, and the choices and rights you have.

MIBA is **local-first**: by default, your wardrobe (clothing items, outfits, and outfit plans) is stored **on your device**, and a cloud account is **optional**. This policy describes the data practices for both the default on-device experience and the optional cloud and AI features.

By using MIBA you agree to this Privacy Policy. If you do not agree, please do not use the app.

## 2. Information we collect and why

We collect only what is needed to provide the features you use. The purpose is listed with each category.

| Category | What it is | Where it lives | Purpose |
| --- | --- | --- | --- |
| **Wardrobe content** | Clothing items, outfits, outfit plans, tags, notes, and the photos you add | On your device by default; in the cloud **only if** you create an account and back up | Provide the core wardrobe, planning, and styling features |
| **Clothing photos** | Images you capture with the camera or choose from your photo library | On your device; **transmitted to server-side AI providers** for processing (see Section 3) | Auto-labeling, background removal / cut-out, and "worn look" / flat-lay renders |
| **Account information** (optional) | Sign-in via **Firebase Authentication** (Google): your email address, or your Apple/Google account identifier if you use those sign-in buttons. Guest sessions are anonymous | Identity is managed by Firebase; your session token is stored **encrypted** in the iOS Keychain on your device; backed-up wardrobe data is stored with **Supabase**, keyed to your account id | Create and secure your optional account and back up / sync your wardrobe |
| **Invite codes** | Your shareable invite code and any code you claim, tied to your account id | Our referral service (Supabase) | Credit referral rewards and prevent abuse (one claim per account) |
| **Usage & product analytics** | A pseudonymous per-install identifier and app usage events (screen views, taps, in-app searches, feature use) and optional onboarding survey answers | Sent to our analytics provider (PostHog); also shown in an in-app diagnostics panel | Understand how the app is used, fix problems, and improve features |
| **Subscription status** | Your MIBA Premium entitlement and purchase state | Managed by Apple and our subscription manager (RevenueCat) | Unlock and maintain premium features; restore purchases |
| **Location** (optional) | Approximate device location, **when-in-use only** | Coordinates are sent to a weather provider (Open-Meteo) to fetch current conditions; not stored by us for profiling | Suggest weather-appropriate outfits for today |
| **Diagnostics / logs** | Non-identifying technical events for debugging | On your device (in-app Logs panel); some events also flow to analytics | Diagnose issues and keep the app reliable |

We do **not** ask for your name (beyond an optional display name), phone number, or contacts, we do not track your precise location persistently, and we do not sell your personal information.

## 3. How your photos are processed (AI subprocessors)

When you scan or add a clothing photo, and when you generate a cut-out or a "worn look"/flat-lay render, the image is **transmitted to server-side artificial-intelligence providers** that perform the processing. The app selects a provider based on availability and configuration; depending on the operation and setup, your image may be sent to one of the following:

- **Auto-labeling** (identifying the garment type, color, and attributes): Google (Gemini), Clarifai, Anthropic (Claude), and/or our self-hosted service.
- **Background removal / cut-out**: our self-hosted GPU vision service running on Modal, fal, remove.bg, and/or Hugging Face.
- **"Worn look" (ghost-mannequin) and flat-lay renders**: Replicate, Google (Gemini), and/or the self-hosted Modal GPU service.
- **Inspiration / styling content** may involve Anthropic (Claude) and a web-content provider (Firecrawl) to assemble suggestions.

These providers process your image to return a result (a label, a cut-out, or a render). Processed outputs may be cached on your device and, if you enable cloud sync, stored with your wardrobe. Their handling of data is governed by their own terms and privacy policies. See the subprocessor list in Section 4.

**We do not use your photos to train AI models, and we do not authorize our providers to do so. We do not perform facial recognition and do not extract biometric identifiers (such as faceprints or body measurements) from your photos.** Renders are image-to-image transformations of the garment.

Tip: photograph clothing laid flat or on a hanger. If a photo includes a person, make sure you have their consent before uploading.

If no AI provider is configured, MIBA falls back to keeping your original photo uncut and applying non-AI defaults, but the standard app experience relies on these providers.

## 4. Third-party services and subprocessors

MIBA relies on the following third parties. Each processes only the data needed for its function.

| Subprocessor | Function | Data it may receive |
| --- | --- | --- |
| **Apple** (App Store, In-App Purchase) | App distribution and payments | Purchase and subscription events (we do not receive your payment card details) |
| **RevenueCat** | Subscription management | Pseudonymous purchase/entitlement identifiers and subscription state |
| **Google Firebase Authentication** (optional) | Sign-in and identity (email/password, Sign in with Apple, Google, anonymous guest) | Your email or federated account identifier; anonymous ids for guest sessions |
| **Supabase** (optional) | Database and object storage for wardrobe backup/sync and referral records | Synced wardrobe data and invite-code records, keyed to your account id, only if you create an account |
| **PostHog** | Product analytics | Pseudonymous install identifier and usage events |
| **Google (Gemini)** | Image labeling; some renders | Clothing images you submit for processing |
| **Clarifai** | Image labeling | Clothing images you submit for processing |
| **Anthropic (Claude)** | Image labeling; styling suggestions | Clothing images and/or prompt text |
| **remove.bg**, **fal**, **Hugging Face** | Background removal / cut-out | Clothing images you submit for processing |
| **Replicate** | "Worn look" and flat-lay renders | Clothing images you submit for processing |
| **Self-hosted GPU service on Modal** | Cut-outs, flat-lay, renders, 3D | Clothing images you submit for processing |
| **Open-Meteo** | Weather data | Approximate coordinates (only when you enable weather) |
| **Firecrawl** | Web content for inspiration/styling | Search or prompt text (not your wardrobe photos) |
| **Upstash / Cloudflare** (infrastructure, optional) | Rate limiting and edge protection for our API | Network metadata such as IP address and a device identifier header |

This list may change as we add or replace providers; we will update this policy accordingly (Section 11).

## 5. International data transfers

MIBA and several of the providers above operate in the United States and other countries. If you use MIBA from outside those countries, including from the European Economic Area, the United Kingdom, or Switzerland, your information may be transferred to, stored, and processed in the United States and other jurisdictions whose data-protection laws may differ from those of your country. Where such transfers require safeguards, we rely on the mechanisms offered by our providers, such as Standard Contractual Clauses and, where applicable, EU-U.S. Data Privacy Framework certification.

## 6. Data retention

- **On-device data** (wardrobe, outfits, plans, cached cut-outs and renders, diagnostics, the analytics install id) remains on your device until you delete it, delete the app, or use the in-app "Delete account" action.
- **Cloud data** (if you enable an account) is retained until you delete your account or ask us to delete it. "Delete account" purges your synced wardrobe, your referral records, and the sign-in account itself.
- **AI provider processing** is generally transient, images are sent to obtain a result, but each provider retains data according to its own policies. We do not authorize providers to retain your images for training.
- **Analytics events** are retained by our analytics provider (PostHog) only as long as needed for the purposes in Section 2; you can request deletion of events tied to your install id at any time (Section 12).

## 7. Security

- Your optional sign-in session is stored **encrypted** in the iOS Keychain using secure device storage, not in plaintext.
- Provider secret keys are never shipped in the app; image-processing calls that require secret keys run behind our server-side API boundary.
- Our API routes apply abuse and cost protections (authentication, rate limiting, request-size caps, and daily budget limits) to reduce misuse.
- Cloud data access is protected by provider authentication and row-level security.

No method of transmission or storage is 100% secure, and we cannot guarantee absolute security.

## 8. Children's privacy

MIBA is **not directed to children under 13**, and we do not knowingly collect personal information from children under 13. The app is intended for users **13 years of age and older**. Photos containing a child's image are personal information under COPPA, if we learn we have collected personal information from a child under 13, we will delete it. Parents/guardians: contact privacy@mibaapp.com.

MIBA is currently offered in the United States. If we make the app available in the EEA/UK, we will apply the higher minimum ages required in some of those countries (up to 16) and update this policy.

## 9. Your rights and choices

You can exercise the following at any time:

- **Access & portability**, your wardrobe is on your device and, if enabled, in your cloud account.
- **Export**, **Preferences → "Export my data"** shares your wardrobe, outfits, and wear log as JSON.
- **Correction**, edit or re-label any item, outfit, or plan directly in the app.
- **Deletion**, you can **permanently delete your account and all associated data from within the app**: go to **Profile → "Delete account."** This deletes your synced wardrobe data, your referral records, and your sign-in account itself, then erases all on-device data, returning the app to a fresh-install state. This is a full deletion, not a deactivation (consistent with Apple App Store Guideline 5.1.1(v)).
- **Permissions**, camera, photo library, and location access are optional and controlled in your device Settings. Location is used only when in use, only for weather-based suggestions, and is requested contextually (never silently at launch).
- **Analytics**, analytics use a pseudonymous install id, not your name or email. To have your analytics events deleted, contact privacy@mibaapp.com with your request; deleting the app stops all further collection.

To make a request or ask a question, contact us (Section 12).

## 10. Region-specific disclosures

### California (CCPA/CPRA)

If you are a California resident, you have the right to know what personal information we collect, to request access to and deletion of it, and to not be discriminated against for exercising your rights. **We do not sell or "share" (as defined by the CPRA) your personal information for cross-context behavioral advertising**, so no "Do Not Sell/Share" mechanism is required. You may exercise deletion directly via **Profile → "Delete account,"** or by contacting us. An authorized agent may submit a request on your behalf by emailing privacy@mibaapp.com with proof of your written authorization.

### EEA / UK (GDPR/UK GDPR)

If you are in the European Economic Area or the United Kingdom, the legal bases we rely on are: **performance of a contract** (providing the wardrobe, sync, image processing, and subscription features you request), **consent** (for optional location and, where applicable, analytics), and **legitimate interests** (securing the service and improving the product). You have the rights of access, rectification, erasure, restriction, portability, and objection, and the right to lodge a complaint with your local supervisory authority. The data controller is Huy Nguyen (sole proprietor), Oklahoma, USA. We have not appointed an EU/UK representative or DPO; if we begin actively offering MIBA in the EEA/UK, we will reassess these obligations and update this policy.

## 11. Changes to this policy

We may update this Privacy Policy from time to time. When we make material changes, we will update the "Effective date" above and, where appropriate, provide additional notice in the app. Your continued use of MIBA after an update means you accept the revised policy.

## 12. Contact

Questions or requests regarding this policy or your data:

**Huy Nguyen, d/b/a MIBA**
Email: privacy@mibaapp.com
Address: P.O. Box pending activation; it will be posted here the week of July 7, 2026. Email is the fastest way to reach us.
