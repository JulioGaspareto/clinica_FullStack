import { examePacienteRepository, type ExamePacienteRepository } from "../repositories/ExamePacienteRepository";

export class ExamePacienteService {
    constructor(private readonly repository: ExamePacienteRepository) {
    }

    async listarTodosExames(pacienteId?: number) {
        return await this.repository.listarTodosExames(pacienteId)
    }

    async buscarExamePorId(idExame: number) {
        return await this.repository.buscarExamePorId(idExame)
    }

    async criarExame(dadosExame: any) {
        return await this.repository.criarExame(dadosExame)
    }

    async atualizarExame(idExame: number, dadosParaAtualizar: any) {
        return await this.repository.atualizarExame(idExame, dadosParaAtualizar)
    }

    async deletarExame(idExame: number) {
        return await this.repository.deletarExame(idExame)
    }
}

export const examePacienteService = new ExamePacienteService(examePacienteRepository)