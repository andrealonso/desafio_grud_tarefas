import http from "http";

const server = http.createServer((req, res) => {
  const { method, url } = req;
  console.log(url);
  if (method === "GET" && url === "/tarefas") {
    return res.end("Lista de tarefas");
  }
  if (method === "POST" && url === "/tarefas") {
    return res.end("Criar nova tarefa");
  }

  return res.end("Servidor API rodando!");
});

server.listen(3333, () => console.log("Server is running on port 3333"));
