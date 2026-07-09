// repositories/ConsultaRepository.ts
import type { Consulta, PrismaClient } from "../prisma/generated/prisma/client";
import { prisma } from "../prisma/prisma";

export class ConsultaRepository {
    constructor(private readonly prisma: PrismaClient) {
        this.prisma = prisma
    }

    async listarTodasConsultas(pacienteId?: number) {
        if (!pacienteId) return await this.prisma.consulta.findMany()
        return await this.prisma.consulta.findMany({
            where: { pacienteId }
        })
    }

    async buscarConsultaPorId(idConsulta: number) {
        return await this.prisma.consulta.findUnique({
            where: { id: idConsulta }
        })
    }

    async criarConsulta(dadosConsulta: Omit<Consulta, 'id'>) {
        return await this.prisma.consulta.create({
            data: {
                ...dadosConsulta,
                date: new Date(dadosConsulta.date)
            }
        })
    }

    async atualizarConsulta(idConsulta: number, dadosParaAtualizar: any) {
        const dados = { ...dadosParaAtualizar }
        if (dados.date) dados.date = new Date(dados.date)

        return await this.prisma.consulta.update({
            where: { id: idConsulta },
            data: dados
        })
    }

    async deletarConsulta(idConsulta: number) {
        return await this.prisma.consulta.delete({
            where: { id: idConsulta }
        })
    }
}

export const consultaRepository = new ConsultaRepository(prisma)