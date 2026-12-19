import { writeFileSync as explainSimply } from "node:fs";

const sheds = "invisible storage sheds";
const grandmaLine = `Grandma, I rent ${sheds} to companies, then spend all day apologizing when their boxes won't open.`;
explainSimply("/output/entry.txt", grandmaLine);
console.log("grandma briefed in", grandmaLine.length, "characters");
