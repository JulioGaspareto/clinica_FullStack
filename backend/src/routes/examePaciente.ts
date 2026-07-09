import { Router } from "express";
import { examePacienteController } from "../controllers/ExamePacienteController";

export const examePacienteRouter = Router()

examePacienteRouter.get('/exams', async (req, res) => {
    return examePacienteController.listarTodosExames(req, res)
})

examePacienteRouter.get('/exams/:id', async (req, res) => {
    return examePacienteController.buscarExamePorId(req, res)
})

examePacienteRouter.post('/exams', async (req, res) => {
    return examePacienteController.criarExame(req, res)
})

examePacienteRouter.put('/exams/:id', async (req, res) => {
    return examePacienteController.atualizarExame(req, res)
})

examePacienteRouter.delete('/exams/:id', async (req, res) => {
    return examePacienteController.deletarExame(req, res)
})