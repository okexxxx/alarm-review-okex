import { writeFileSync } from "fs";

// Personifying a cheerful alarm clock as harassment worth a restraining order is absurd.
const review =
  "This alarm clock is so aggressively cheerful it should come with a restraining order.";

try {
  writeFileSync("/output/entry.txt", review);
} catch {
  writeFileSync("./entry.txt", review);
}
