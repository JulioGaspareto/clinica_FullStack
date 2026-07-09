// repositories/PacienteRepository.ts
import type { Paciente, PrismaClient } from "../prisma/generated/prisma/client";
import { prisma } from "../prisma/prisma";

export class PacienteRepository {
    constructor(private readonly prisma: PrismaClient) {
        this.prisma = prisma
    }

    async listarTodosPacientes() {
        return await this.prisma.paciente.findMany()
    }

    async buscarPacientePorId(idPaciente: number) {
        return await this.prisma.paciente.findUnique({
            where: { id: idPaciente }
        })
    }

   async criarPaciente(dadosPaciente: any) {
        return await this.prisma.paciente.create({
            data: {
                fullName: dadosPaciente.fullName || "",
                gender: dadosPaciente.gender || "",
                birthdate: new Date(dadosPaciente.birthdate || ""),
                cpf: dadosPaciente.cpf || "",
                rg: dadosPaciente.rg,
                maritalStatus: dadosPaciente.maritalStatus,
                phone: dadosPaciente.phone,
                email: dadosPaciente.email,
                birthplace: dadosPaciente.birthplace,
                emergencyContact: dadosPaciente.emergencyContact,
                allergies: dadosPaciente.allergies,
                specialCare: dadosPaciente.specialCare,
                healthInsurance: dadosPaciente.healthInsurance,
                insuranceNumber: dadosPaciente.insuranceNumber,
                insuranceValidity: dadosPaciente.insuranceValidity ? new Date(dadosPaciente.insuranceValidity) : null,
                cep: dadosPaciente.cep,
                city: dadosPaciente.city,
                state: dadosPaciente.state,
                street: dadosPaciente.street,
                number: dadosPaciente.number,
                complement: dadosPaciente.complement,
                neighborhood: dadosPaciente.neighborhood,
                reference: dadosPaciente.reference,
            }
        })
    }

    async atualizarPaciente(idPaciente: number, dadosParaAtualizar: any) {
        const dados = { ...dadosParaAtualizar }
        if (dados.birthdate) dados.birthdate = new Date(dados.birthdate)
        if (dados.insuranceValidity) dados.insuranceValidity = new Date(dados.insuranceValidity)

        return await this.prisma.paciente.update({
            where: { id: idPaciente },
            data: dados
        })
    }

    async deletarPaciente(idPaciente: number) {
        return await this.prisma.paciente.delete({
            where: { id: idPaciente }
        })
    }
}

export const pacienteRepository = new PacienteRepository(prisma)