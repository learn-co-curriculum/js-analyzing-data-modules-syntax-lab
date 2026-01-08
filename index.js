// Import datejs for date formatting
require("datejs");

// Function to combine arrays of usernames and add today's date
function combineUsers(...args) {
  const combinedObject = {
    // Merge all arrays into one
    users: args.flat(),
    // Add today's date
    merge_date: new Date().toString("M/d/yyyy"),
  };

  return combinedObject;
}

// Export as object with property combineUsers
module.exports = {
  combineUsers,
};
