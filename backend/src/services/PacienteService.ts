// services/PacienteService.ts
import type { Paciente } from "../prisma/generated/prisma/client";
import { pacienteRepository, type PacienteRepository } from "../repositories/PacienteRepository";

type Endereco = {
    cep?: string
    city?: string
    state?: string
    street?: string
    number?: string
    complement?: string
    neighborhood?: string
    reference?: string
}

type PacienteInput = Partial<Paciente> & { address?: Endereco }

export class PacienteService {
    constructor(private readonly repository: PacienteRepository) {
    }

    async listarTodosPacientes() {
        return await this.repository.listarTodosPacientes()
    }

    async buscarPacientePorId(idPaciente: number) {
        return await this.repository.buscarPacientePorId(idPaciente)
    }

    async criarPaciente(dadosPaciente: PacienteInput) {
        const { address, ...dadosBasicos } = dadosPaciente
        return await this.repository.criarPaciente({
            ...dadosBasicos,
            ...address
        })
    }

    async atualizarPaciente(idPaciente: number, dadosParaAtualizar: PacienteInput) {
        const { address, ...dadosBasicos } = dadosParaAtualizar
        return await this.repository.atualizarPaciente(idPaciente, {
            ...dadosBasicos,
            ...address
        })
    }

    async deletarPaciente(idPaciente: number) {
        return await this.repository.deletarPaciente(idPaciente)
    }
}

export const pacienteService = new PacienteService(pacienteRepository)