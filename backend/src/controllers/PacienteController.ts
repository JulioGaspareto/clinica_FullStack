// controllers/PacienteController.ts
import type { Request, Response } from "express";
import { pacienteService, PacienteService } from "../services/PacienteService";

class PacienteController {
    constructor(private readonly service: PacienteService) {
    }

    async listarTodosPacientes(req: Request, res: Response) {
        try {
            const pacientes = await this.service.listarTodosPacientes()
            return res.status(200).json(pacientes)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async buscarPacientePorId(req: Request, res: Response) {
        try {
            const idPaciente = Number(req.params.id)
            const paciente = await this.service.buscarPacientePorId(idPaciente)
            return res.status(200).json(paciente)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async criarPaciente(req: Request, res: Response) {
        try {
            const pacienteCriado = await this.service.criarPaciente(req.body)
            return res.status(201).json(pacienteCriado)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async atualizarPaciente(req: Request, res: Response) {
        try {
            const idPaciente = Number(req.params.id)
            const pacienteAtualizado = await this.service.atualizarPaciente(idPaciente, req.body)
            return res.status(200).json(pacienteAtualizado)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async deletarPaciente(req: Request, res: Response) {
        try {
            const idPaciente = Number(req.params.id)
            const paciente = await this.service.deletarPaciente(idPaciente)
            return res.status(200).json({
                mensagem: "Paciente deletado com sucesso!",
                data: paciente
            })
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }
}

export const pacienteController = new PacienteController(pacienteService)