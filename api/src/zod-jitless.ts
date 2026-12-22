import { z } from "zod";

// Zod builds validators with `new Function`, which a compiled executable has to interpret, so they run slower.
// This has to run before any schema is created.
z.config({ jitless: true });
