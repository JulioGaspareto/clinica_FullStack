// routes/paciente.ts
import { Router } from "express";
import { pacienteController } from "../controllers/PacienteController";

export const pacienteRouter = Router()

pacienteRouter.get('/patients', async (req, res) => {
    return pacienteController.listarTodosPacientes(req, res)
})

pacienteRouter.get('/patients/:id', async (req, res) => {
    return pacienteController.buscarPacientePorId(req, res)
})

pacienteRouter.post('/patients', async (req, res) => {
    return pacienteController.criarPaciente(req, res)
})

pacienteRouter.put('/patients/:id', async (req, res) => {
    return pacienteController.atualizarPaciente(req, res)
})

pacienteRouter.delete('/patients/:id', async (req, res) => {
    return pacienteController.deletarPaciente(req, res)
})