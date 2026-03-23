# Portfolio Walkthrough — Application Answers

## What does the product do and how would a user interact with it?

The Volunteer Onboarding Tracker automates the process of receiving, tracking, and following up with new volunteer signups. A campaign manager sends out a Google Form link. When a volunteer submits the form, the system automatically adds them to a tracking sheet, sends them a personalized welcome email, and notifies the team lead — all without any manual steps. The team lead monitors progress through a Dashboard tab that shows every volunteer's name, role interest, current status, and how long ago they signed up. The only manual action is updating a volunteer's status from "Pending" to "Contacted" or "Completed" as onboarding progresses. The system is designed so that non-technical staff interact only with a form and a spreadsheet — no code, no extra tools.

## Main features and functionalities:

- Automated intake via Google Forms (name, email, phone, role interest, availability)
- Automatic welcome email sent to each new volunteer on signup
- Automatic team lead notification email with full signup details
- Centralized tracking sheet with status columns (Pending/Contacted/Completed)
- Auto-updating Dashboard tab with days-since-submission tracking
- Error handling for failed emails with visible status indicators
- Built for non-technical users — all interaction happens through familiar Google Workspace tools

## What programming languages, frameworks, or tools did you use?

- Google Apps Script (JavaScript) for all automation logic
- Google Forms for data collection
- Google Sheets for tracking and dashboard
- Gmail API (via GmailApp) for automated email sending
- Google Workspace triggers for event-driven automation
