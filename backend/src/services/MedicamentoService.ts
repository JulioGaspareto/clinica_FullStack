// services/MedicamentoService.ts
import type { Medicamento } from "../prisma/generated/prisma/client";
import { medicamentoRepository, type MedicamentoRepository } from "../repositories/MedicamentoRepository";

export class MedicamentoService {
    constructor(private readonly repository: MedicamentoRepository) {
    }

    async listarTodosMedicamentos() {
        return await this.repository.listarTodosMedicamentos()
    }

    async buscarMedicamentoPorId(idMedicamento: number) {
        return await this.repository.buscarMedicamentoPorId(idMedicamento)
    }

    async criarMedicamento(dadosMedicamento: Omit<Medicamento, 'id'>) {
        return await this.repository.criarMedicamento(dadosMedicamento)
    }

    async atualizarMedicamento(idMedicamento: number, dadosParaAtualizar: any) {
        return await this.repository.atualizarMedicamento(idMedicamento, dadosParaAtualizar)
    }

    async deletarMedicamento(idMedicamento: number) {
        return await this.repository.deletarMedicamento(idMedicamento)
    }
}

export const medicamentoService = new MedicamentoService(medicamentoRepository)