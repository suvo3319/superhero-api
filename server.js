const jsonServer = require("json-server");
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults({
  static: true,
  logger: true,
  bodyParser: true,
  readOnly: false,
});

const port = process.env.PORT || 3001;

server.use(middlewares);

server.get("/", (req, res) => {
  res.send("Superheroes API running");
});

server.use(router);

server.listen(port, () => {
  console.log(`JSON Server is running on port ${port}`);
});
