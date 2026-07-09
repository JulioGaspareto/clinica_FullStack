// services/ConsultaService.ts
import type  {Consulta}  from "../prisma/generated/prisma/client";
import { consultaRepository, type ConsultaRepository } from "../repositories/ConsultaRepository";

export class ConsultaService {
    constructor(private readonly repository: ConsultaRepository) {
    }

    async listarTodasConsultas(pacienteId?: number) {
        return await this.repository.listarTodasConsultas(pacienteId)
    }

    async buscarConsultaPorId(idConsulta: number) {
        return await this.repository.buscarConsultaPorId(idConsulta)
    }

    async criarConsulta(dadosConsulta: Omit<Consulta, 'id'>) {
        return await this.repository.criarConsulta(dadosConsulta)
    }

    async atualizarConsulta(idConsulta: number, dadosParaAtualizar: any) {
        return await this.repository.atualizarConsulta(idConsulta, dadosParaAtualizar)
    }

    async deletarConsulta(idConsulta: number) {
        return await this.repository.deletarConsulta(idConsulta)
    }
}

export const consultaService = new ConsultaService(consultaRepository)