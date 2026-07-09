// controllers/MedicamentoController.ts
import type { Request, Response } from "express";
import { medicamentoService, MedicamentoService } from "../services/MedicamentoService";

class MedicamentoController {
    constructor(private readonly service: MedicamentoService) {
    }

    async listarTodosMedicamentos(req: Request, res: Response) {
        try {
            const medicamentos = await this.service.listarTodosMedicamentos()
            return res.status(200).json(medicamentos)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async buscarMedicamentoPorId(req: Request, res: Response) {
        try {
            const idMedicamento = Number(req.params.id)
            const medicamento = await this.service.buscarMedicamentoPorId(idMedicamento)
            return res.status(200).json(medicamento)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async criarMedicamento(req: Request, res: Response) {
        try {
            const medicamentoCriado = await this.service.criarMedicamento(req.body)
            return res.status(201).json(medicamentoCriado)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async atualizarMedicamento(req: Request, res: Response) {
        try {
            const idMedicamento = Number(req.params.id)
            const medicamentoAtualizado = await this.service.atualizarMedicamento(idMedicamento, req.body)
            return res.status(200).json(medicamentoAtualizado)
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }

    async deletarMedicamento(req: Request, res: Response) {
        try {
            const idMedicamento = Number(req.params.id)
            const medicamento = await this.service.deletarMedicamento(idMedicamento)
            return res.status(200).json({
                mensagem: "Medicamento deletado com sucesso!",
                data: medicamento
            })
        } catch (error) {
            console.log(error)
            return res.status(404).json({ error })
        }
    }
}

export const medicamentoController = new MedicamentoController(medicamentoService)