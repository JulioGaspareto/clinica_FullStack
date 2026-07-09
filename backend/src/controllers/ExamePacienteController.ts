import type { Request, Response } from "express";
import { examePacienteService, ExamePacienteService } from "../services/ExamePacienteService";

class ExamePacienteController {
    constructor(private readonly service: ExamePacienteService) {
    }

    async listarTodosExames(req: Request, res: Response) {
        try {
            const pacienteId = req.query.patientId ? Number(req.query.patientId) : undefined
            const exames = await this.service.listarTodosExames(pacienteId)
            return res.status(200).json(exames)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async buscarExamePorId(req: Request, res: Response) {
        try {
            const idExame = Number(req.params.id)
            const exame = await this.service.buscarExamePorId(idExame)
            return res.status(200).json(exame)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async criarExame(req: Request, res: Response) {
        try {
            const { patientId, ...resto } = req.body
            const dadosExame = { ...resto, pacienteId: Number(patientId) }
            const exameCriado = await this.service.criarExame(dadosExame)
            return res.status(201).json(exameCriado)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async atualizarExame(req: Request, res: Response) {
        try {
            const idExame = Number(req.params.id)
            const { patientId, ...resto } = req.body
            const dadosParaAtualizar = patientId ? { ...resto, pacienteId: Number(patientId) } : resto
            const exameAtualizado = await this.service.atualizarExame(idExame, dadosParaAtualizar)
            return res.status(200).json(exameAtualizado)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async deletarExame(req: Request, res: Response) {
        try {
            const idExame = Number(req.params.id)
            const exame = await this.service.deletarExame(idExame)
            return res.status(200).json({
                mensagem: "Exame deletado com sucesso!",
                data: exame
            })
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }
}

export const examePacienteController = new ExamePacienteController(examePacienteService)