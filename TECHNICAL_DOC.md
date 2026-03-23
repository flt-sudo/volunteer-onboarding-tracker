# Volunteer Onboarding Tracker — Technical Documentation

## Architecture Overview
This system uses Google Forms, Google Sheets, Google Apps Script, and Gmail to create an automated volunteer onboarding pipeline.

### System Flow
```
Google Form submission
    → Apps Script trigger (onFormSubmit)
        → Writes status fields to response row
        → Sends welcome email to volunteer via Gmail
        → Sends notification email to team lead via Gmail
        → Updates Dashboard tab with current data
```

## Files
- **Code.gs** — Contains all automation logic

## Functions

### onFormSubmit(e)
- Triggered automatically on every form submission
- Reads the new row's data from the response sheet
- Sets Status to "Pending"
- Sends personalized welcome email to volunteer
- Sends notification email to team lead with signup details
- Calls updateDashboard() to sync the dashboard

### updateDashboard()
- Clears existing dashboard data (preserves headers)
- Loops through all response rows
- Writes name, role, status, date, and days-since-submission to Dashboard tab
- Calculates days since submission dynamically

### createTrigger()
- Run once during setup
- Creates an onFormSubmit trigger bound to the spreadsheet
- No need to run again after initial setup

## Configuration
- **TEAM_LEAD_EMAIL** (line 2 of Code.gs): Set to the email address that should receive new volunteer notifications

## Modifying the System
- To change the welcome email text: edit the welcomeBody variable in onFormSubmit()
- To change the notification email text: edit the leadBody variable in onFormSubmit()
- To add new status options: update the Status column manually in the response sheet
- To add new form fields: add fields to the form, then update column references in Code.gs
