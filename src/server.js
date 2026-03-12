import http from "http";
import { json } from "./middlewares/json.js";
import { routes } from "./routes.js";
import { extractQueryParam } from "./utils/extract-query-param.js";

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  await json(req, res);

  const route = routes.find(
    (route) => route.method === method && route.path.test(url),
  );

  if (route) {
    const routeParameters = req.url.match(route.path);
    const { query, ...params } = routeParameters.groups;
    req.params = params;
    req.query = query ? extractQueryParam(query) : {};
    return route.handler(req, res);
  }

  return res.writeHead(404).end("Endpoint não encontrado");
});

server.listen(3333, () => console.log("Server is running on port 3333"));
