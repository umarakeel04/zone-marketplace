import { createServer } from "node:http";
import { parseArgs } from "node:util";
import sirv from "sirv";

const { values } = parseArgs({
  options: { port: { type: "string", short: "p", default: "4173" } },
});
const port = Number(values.port);
const serve = sirv("out", {
  dev: true,
  setHeaders(response, pathname) {
    if (pathname === "/v3/hero.mp4" || pathname === "/v3/hero-phone.mp4") {
      response.setHeader("Cache-Control", "public, max-age=604800");
    }
  },
});
createServer(serve).listen(port, "127.0.0.1", () => {
  console.log(`ZONE Marketplace at http://127.0.0.1:${port}/`);
});
