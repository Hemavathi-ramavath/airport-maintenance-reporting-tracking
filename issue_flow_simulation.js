function reportIssue(issueType, location) {
  console.log("Issue Reported:", issueType, location);
  assignTeam(issueType);
}

function assignTeam(issueType) {
  console.log("Assigned to maintenance team for:", issueType);
}

reportIssue("Restroom Issue", "Terminal 2");

