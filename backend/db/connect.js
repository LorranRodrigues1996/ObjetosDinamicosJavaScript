// import { MongoClient } from "mongodb";

// export async function run() {
//   // Substitua pela sua string de conexão
//   const uri = "mongodb://localhost:27017";
//   const client = new MongoClient(uri);

//   try {
//     await client.connect();
//     console.log("Conectado com sucesso ao MongoDB!");
//     // Você pode selecionar o banco de dados e coleções aqui
//     const database = client.db("teste");
//     const colecao = database.collection("usuarios");
//   } finally {
//     // Garanta que o cliente se desconecte em caso de erro ou sucesso
//     await client.close();
//   }
// }
// run().catch(console.dir);

import mysql from "mysql2/promise";

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "teste",
});