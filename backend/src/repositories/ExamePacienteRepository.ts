import type { ExamePaciente, PrismaClient } from "../prisma/generated/prisma/client";
import { prisma } from "../prisma/prisma";

export class ExamePacienteRepository {
    constructor(private readonly prisma: PrismaClient) {
        this.prisma = prisma
    }

    async listarTodosExames(pacienteId?: number) {
        if (!pacienteId) return await this.prisma.examePaciente.findMany()
        return await this.prisma.examePaciente.findMany({
            where: { pacienteId }
        })
    }

    async buscarExamePorId(idExame: number) {
        return await this.prisma.examePaciente.findUnique({
            where: { id: idExame }
        })
    }

    async criarExame(dadosExame: any) {
        return await this.prisma.examePaciente.create({
            data: {
                ...dadosExame,
                date: new Date(dadosExame.date)
            }
        })
    }

    async atualizarExame(idExame: number, dadosParaAtualizar: any) {
        const dados = { ...dadosParaAtualizar }
        if (dados.date) dados.date = new Date(dados.date)

        return await this.prisma.examePaciente.update({
            where: { id: idExame },
            data: dados
        })
    }

    async deletarExame(idExame: number) {
        return await this.prisma.examePaciente.delete({
            where: { id: idExame }
        })
    }
}

export const examePacienteRepository = new ExamePacienteRepository(prisma)