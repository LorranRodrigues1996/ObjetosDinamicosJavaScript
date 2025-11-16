import { db } from "../db/connect.js"

export const produtoModel = {
    findProduct: (id) => {
        return new Promise((resolve, reject) => {
            db.query("SELECT * FROM produtos WHERE id = ?", id)
            .then((resolve) => {
                resolve("Resultados", resolve)
            }).catch((error) => {
                reject("Erro ao retornar resultado", error)
            })
        })
    },
    insertUsers: (dados) => {
    return new Promise((resolve, reject) => {
        db.query(
        `INSERT INTO users (nome, email, senha, cargo) VALUES (?, ?, ?, ?)`,
        [dados.nome, dados.email, dados.senha, dados.cargo]
        )
        .then(([result]) => {
            resolve({
            mensagem: "Dados inseridos no banco de dados com sucesso!",
            insertId: result.insertId,
            }); 
        })
        .catch((error) => {
            reject("Erro ao inserir usuário no banco de dados: " + error);
        });
    });
    }
} 