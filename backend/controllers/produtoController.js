import { produtoModel } from "../models/produtoModel.js"

export async function encontraProduto(req, res){
    const id = req.params
    const produto = await produtoModel.findProduct(id)

    console.log(produto)
}
export async function insereUsuario(req, res) {
  try {
    const dados = {
      nome: req.body.nome,
      email: req.body.email,
      senha: req.body.senha,
      cargo: req.body.cargo,
    };

    const resultado = await produtoModel.insertUsers(dados);

    if (resultado && resultado.insertId) {
      res.status(201).json({
        mensagem: "Usuário inserido com sucesso!",
        id: resultado.insertId,
      });
    } else {
      res.status(400).json({ mensagem: "Falha ao inserir usuário." });
    }
  } catch (error) {
    console.error("Erro interno:", error);
    res.status(500).json({ erro: "Erro interno ao inserir usuário." });
  }
}