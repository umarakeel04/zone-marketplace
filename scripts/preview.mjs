import { createServer } from "node:http";
import { parseArgs } from "node:util";
import sirv from "sirv";

const { values } = parseArgs({
  options: { port: { type: "string", short: "p", default: "4173" } },
});
const port = Number(values.port);
createServer(sirv("out", { dev: true })).listen(port, "127.0.0.1", () => {
  console.log(`ZONE Marketplace at http://127.0.0.1:${port}/`);
});
