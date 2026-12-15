import { prisma } from '../config/database.js';
// REPOSITÓRIO de Evento.
// IMPORTANTE: na listagem, TRAGA JUNTO o local de cada evento (include) — a API e a
// tela precisam do nome do local. Métodos: listarTodos(), buscarPorId(id), criar(dados).
export class EventosRepositoryPrisma {
  // TODO: implemente os métodos (lembre do include do local).
  async listarTodos() {
    return prisma.evento.findMany(
      {
        include: { local: true }, 
        orderBy: { id: "asc" }
      }
    );
  }

  async buscarPorId(id) {
    return prisma.evento.findUnique(
      { 
        where: { id }, 
        include: { local: true }
      }
    );
  }

  async criar(dados) {
    return prisma.evento.create(
      { 
        data: dados, 
        include: { local: true}
      }
    );
  }
}
