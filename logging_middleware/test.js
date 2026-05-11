const { Log } = require("./index");

Log("frontend", "info", "utils", "Logging middleware test - works correctly")
  .then(res => console.log("Log response:", res));