import { Livro, ILivro } from "../models/Livro";

export function recuperarTodos(genero?: string) {
  const filtro = genero ? { genero } : {};
  return Livro.find(filtro);
}

export function recuperarPorId(id: string) {
  return Livro.findById(id);
}

export function cadastrar(dados: ILivro) {
  return Livro.create(dados);
}

export function atualizarPorId(id: string, dados: ILivro) {
  return Livro.findByIdAndUpdate(id, dados, { new: true });
}

export function removerPorId(id: string) {
  return Livro.findByIdAndDelete(id);
}
