// Import datejs
require("datejs");

function combineUsers(...args) {
  const combinedObject = {
    users: [],
  };

  for (let i = 0; i < args.length; i++) {
    const userArray = args[i];
    combinedObject.users.push(...userArray);
  }

  combinedObject.merge_date = new Date().toString("M/d/yyyy");

  return combinedObject;
}
// Example usage:
const result = combineUsers(["james", "sara"], ["daniel", "done"], ["david"]);

//console.log(result);

// Export for tests
module.exports = {
  ...(typeof combineUsers !== "undefined" && { combineUsers }),
};
