import * as http from "node:http";
import { valorantApp } from "./valorant-app";

const server = http.createServer(valorantApp);

const port = process.env.PORT || 3001;

server.listen(port, () => {
  console.log(`Servidor Valorant Esportes BR iniciado na porta ${port}`);
});
