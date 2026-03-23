// CHANGE THIS to your own email (for testing)
var TEAM_LEAD_EMAIL = "REPLACE_WITH_YOUR_EMAIL";

function onFormSubmit(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  var row = sheet.getLastRow();

  var timestamp = sheet.getRange(row, 1).getValue();
  var name = sheet.getRange(row, 2).getValue();
  var email = sheet.getRange(row, 3).getValue();
  var phone = sheet.getRange(row, 4).getValue();
  var role = sheet.getRange(row, 5).getValue();
  var availability = sheet.getRange(row, 6).getValue();

  sheet.getRange(row, 7).setValue("Pending");

  var welcomeBody = "Hi " + name + ",\n\n";
  welcomeBody += "Thank you for signing up as a volunteer!\n\n";
  welcomeBody += "Role: " + role + "\n";
  welcomeBody += "Availability: " + availability + "\n\n";
  welcomeBody += "A team lead will be in touch shortly.\n\n";
  welcomeBody += "Best,\nThe Outreach Team";

  try {
    GmailApp.sendEmail(email, "Welcome to the Team!", welcomeBody);
    sheet.getRange(row, 8).setValue("Yes");
  } catch (err) {
    sheet.getRange(row, 8).setValue("Failed");
  }

  var leadBody = "New signup:\n\n";
  leadBody += "Name: " + name + "\n";
  leadBody += "Email: " + email + "\n";
  leadBody += "Phone: " + phone + "\n";
  leadBody += "Role: " + role + "\n";
  leadBody += "Availability: " + availability + "\n";
  leadBody += "Submitted: " + timestamp;

  try {
    GmailApp.sendEmail(TEAM_LEAD_EMAIL, "New Volunteer: " + name, leadBody);
    sheet.getRange(row, 9).setValue("Yes");
  } catch (err) {
    sheet.getRange(row, 9).setValue("Failed");
  }

  updateDashboard();
}

function updateDashboard() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var responses = ss.getSheets()[0];
  var dashboard = ss.getSheetByName("Dashboard");
  var lastRow = responses.getLastRow();

  if (dashboard.getLastRow() > 1) {
    dashboard.getRange(2, 1, dashboard.getLastRow() - 1, 5).clearContent();
  }

  if (lastRow < 2) return;

  for (var i = 2; i <= lastRow; i++) {
    var name = responses.getRange(i, 2).getValue();
    var role = responses.getRange(i, 5).getValue();
    var status = responses.getRange(i, 7).getValue();
    var timestamp = responses.getRange(i, 1).getValue();
    var days = Math.floor((new Date() - new Date(timestamp)) / 86400000);

    dashboard.getRange(i, 1).setValue(name);
    dashboard.getRange(i, 2).setValue(role);
    dashboard.getRange(i, 3).setValue(status || "Pending");
    dashboard.getRange(i, 4).setValue(timestamp);
    dashboard.getRange(i, 5).setValue(days);
  }
}

function createTrigger() {
  ScriptApp.newTrigger("onFormSubmit")
    .forSpreadsheet(SpreadsheetApp.getActiveSpreadsheet())
    .onFormSubmit()
    .create();
}
