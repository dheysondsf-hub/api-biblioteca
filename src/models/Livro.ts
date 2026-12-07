import { Schema, model } from "mongoose";

export interface ILivro {
  titulo: string;
  autor: string;
  genero: string;
  anoPublicacao: number;
  isbn: string;
  descricao: string;
  imagem: string;
  disponivel: boolean;
}

const livroSchema = new Schema<ILivro>({
  titulo: String,
  autor: String,
  genero: String,
  anoPublicacao: Number,
  isbn: String,
  descricao: String,
  imagem: String,
  disponivel: Boolean
});

export const Livro = model<ILivro>("Livro", livroSchema);
