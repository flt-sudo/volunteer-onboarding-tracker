# Volunteer Onboarding Tracker

Automated volunteer onboarding pipeline built with Google Apps Script.

## What It Does
When a volunteer submits a signup form, the system automatically:
1. Records their info in a tracking spreadsheet
2. Sends them a personalized welcome email
3. Notifies the team lead with signup details
4. Updates a live dashboard for at-a-glance status tracking

## Tech Stack
- Google Apps Script (JavaScript)
- Google Forms / Sheets / Gmail

## Setup
1. Create a Google Form with fields: Name, Email, Phone, Role Interest, Availability
2. Link form to a Google Sheet
3. Add Status, Welcome Email Sent, Lead Notified columns to the response tab
4. Create a Dashboard tab
5. Add Code.gs to the sheet's Apps Script editor
6. Set TEAM_LEAD_EMAIL to your notification email
7. Run createTrigger() once to activate automation

## Documentation
- [User Guide](USER_GUIDE.md) — for non-technical staff
- [Technical Documentation](TECHNICAL_DOC.md) — for developers
