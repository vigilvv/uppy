import http from "http";
const PORT = 3000;

const server = http.createServer((req, res) => res.end("Hello\n"));

server.listen(PORT, () => console.log(`Server is listening on port ${PORT}`));
