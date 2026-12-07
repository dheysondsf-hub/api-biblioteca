import { Request, Response } from "express";
import * as livroService from "../services/livroService";

const erroInvalido = { mensagem: "Identificador ou dados inválidos" };
const naoEncontrado = { mensagem: "Livro não encontrado" };

export async function recuperarTodos(req: Request, res: Response) {
  const genero = req.query.genero;
  const livros = await livroService.recuperarTodos(
    genero ? String(genero) : undefined
  );
  return res.status(200).json(livros);
}

export async function recuperarPorId(req: Request, res: Response) {
  try {
    const livro = await livroService.recuperarPorId(String(req.params.id));
    if (!livro) {
      return res.status(404).json(naoEncontrado);
    }
    return res.status(200).json(livro);
  } catch {
    return res.status(400).json(erroInvalido);
  }
}

export async function cadastrar(req: Request, res: Response) {
  try {
    const livro = await livroService.cadastrar(req.body);
    return res.status(201).json(livro);
  } catch {
    return res.status(400).json(erroInvalido);
  }
}

export async function atualizarPorId(req: Request, res: Response) {
  try {
    const id = String(req.params.id);
    const livro = await livroService.atualizarPorId(id, req.body);
    if (!livro) {
      return res.status(404).json(naoEncontrado);
    }
    return res.status(200).json(livro);
  } catch {
    return res.status(400).json(erroInvalido);
  }
}

export async function removerPorId(req: Request, res: Response) {
  try {
    const livro = await livroService.removerPorId(String(req.params.id));
    if (!livro) {
      return res.status(404).json(naoEncontrado);
    }
    return res.status(204).send();
  } catch {
    return res.status(400).json(erroInvalido);
  }
}
