// routes/medicamento.ts
import { Router } from "express";
import { medicamentoController } from "../controllers/MedicamentoController";

export const medicamentoRouter = Router()

medicamentoRouter.get('/medications', async (req, res) => {
    return medicamentoController.listarTodosMedicamentos(req, res)
})

medicamentoRouter.get('/medications/:id', async (req, res) => {
    return medicamentoController.buscarMedicamentoPorId(req, res)
})

medicamentoRouter.post('/medications', async (req, res) => {
    return medicamentoController.criarMedicamento(req, res)
})

medicamentoRouter.put('/medications/:id', async (req, res) => {
    return medicamentoController.atualizarMedicamento(req, res)
})

medicamentoRouter.delete('/medications/:id', async (req, res) => {
    return medicamentoController.deletarMedicamento(req, res)
})