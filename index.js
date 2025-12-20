// Step 0: Import datejs
require("datejs");

// Step 1: Create combineUsers function
function combineUsers(...args) {
  // Step 2: Initialize the return object
  let combinedObject = {
    users: [],
  };

  // Step 3-4: Merge all arrays
  for (let arr of args) {
    combinedObject.users.push(...arr);
  }

  // Step 5: Get today's date using datejs
  let today = new Date();
  combinedObject.merge_date = today.toString("M/d/yyyy");

  // Step 6: Return object
  return combinedObject;
}

// Export for tests
module.exports = {
  ...(typeof combineUsers !== "undefined" && { combineUsers }),
};
