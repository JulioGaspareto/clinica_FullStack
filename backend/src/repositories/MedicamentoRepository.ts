// repositories/MedicamentoRepository.ts
import type { Medicamento, PrismaClient } from "../prisma/generated/prisma/client";
import { prisma } from "../prisma/prisma";

export class MedicamentoRepository {
    constructor(private readonly prisma: PrismaClient) {
        this.prisma = prisma
    }

    async listarTodosMedicamentos() {
        return await this.prisma.medicamento.findMany()
    }

    async buscarMedicamentoPorId(idMedicamento: number) {
        return await this.prisma.medicamento.findUnique({
            where: { id: idMedicamento }
        })
    }

    async criarMedicamento(dadosMedicamento: Omit<Medicamento, 'id'>) {
        return await this.prisma.medicamento.create({
            data: {
                ...dadosMedicamento,
                expirationDate: new Date(dadosMedicamento.expirationDate)
            }
        })
    }

    async atualizarMedicamento(idMedicamento: number, dadosParaAtualizar: any) {
        const dados = { ...dadosParaAtualizar }
        if (dados.expirationDate) dados.expirationDate = new Date(dados.expirationDate)

        return await this.prisma.medicamento.update({
            where: { id: idMedicamento },
            data: dados
        })
    }

    async deletarMedicamento(idMedicamento: number) {
        return await this.prisma.medicamento.delete({
            where: { id: idMedicamento }
        })
    }
}

export const medicamentoRepository = new MedicamentoRepository(prisma)