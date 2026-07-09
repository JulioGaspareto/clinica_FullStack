// controllers/ConsultaController.ts
import type { Request, Response } from "express";
import { consultaService, ConsultaService } from "../services/ConsultaService";

class ConsultaController {
    constructor(private readonly service: ConsultaService) {
    }

    async listarTodasConsultas(req: Request, res: Response) {
        try {
            const pacienteId = req.query.patientId ? Number(req.query.patientId) : undefined
            const consultas = await this.service.listarTodasConsultas(pacienteId)
            return res.status(200).json(consultas)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async buscarConsultaPorId(req: Request, res: Response) {
        try {
            const idConsulta = Number(req.params.id)
            const consulta = await this.service.buscarConsultaPorId(idConsulta)
            return res.status(200).json(consulta)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async criarConsulta(req: Request, res: Response) {
        try {
            const { patientId, ...resto } = req.body
            const dadosConsulta = { ...resto, pacienteId: Number(patientId) }
            const consultaCriada = await this.service.criarConsulta(dadosConsulta)
            return res.status(201).json(consultaCriada)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async atualizarConsulta(req: Request, res: Response) {
        try {
            const idConsulta = Number(req.params.id)
            const { patientId, ...resto } = req.body
            const dadosParaAtualizar = patientId ? { ...resto, pacienteId: Number(patientId) } : resto
            const consultaAtualizada = await this.service.atualizarConsulta(idConsulta, dadosParaAtualizar)
            return res.status(200).json(consultaAtualizada)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async deletarConsulta(req: Request, res: Response) {
        try {
            const idConsulta = Number(req.params.id)
            const consulta = await this.service.deletarConsulta(idConsulta)
            return res.status(200).json({
                mensagem: "Consulta deletada com sucesso!",
                data: consulta
            })
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }
}

export const consultaController = new ConsultaController(consultaService)