import { AppError } from "../utils/appError.js";
// SERVIÇO de Local — regras de negócio. Métodos: listar(), criar(dados).
export class LocaisService {
  constructor(repo) { this.repo = repo; }
  // TODO: listar(), criar(dados).
  async listar() {
    return this.repo.listarTodos();
  }

  async criar(dados) {
    if(!dados.nome) {
      throw new AppError("O nome do local é obrigatório", 400);
    }
    
    if(!dados.cidade) {
      throw new AppError("A cidade do local é obrigatória", 400);
    }

    return this.repo.criar(dados);
  }
}
