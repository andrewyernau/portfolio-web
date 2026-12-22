import "./zod-jitless";

// Entry point of the production executable. It serves the site unless told to run the worker or the migrations.
switch (process.argv[2]) {
  case "migrate":
    await import("./db/migrate");
    break;
  case "worker":
    await import("./worker");
    break;
  default:
    await import("./index");
}
