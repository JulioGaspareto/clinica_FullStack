// routes/consulta.ts
import { Router } from "express";
import { consultaController } from "../controllers/ConsultaController";

export const consultaRouter = Router()

consultaRouter.get('/consults', async (req, res) => {
    return consultaController.listarTodasConsultas(req, res)
})

consultaRouter.get('/consults/:id', async (req, res) => {
    return consultaController.buscarConsultaPorId(req, res)
})

consultaRouter.post('/consults', async (req, res) => {
    return consultaController.criarConsulta(req, res)
})

consultaRouter.put('/consults/:id', async (req, res) => {
    return consultaController.atualizarConsulta(req, res)
})

consultaRouter.delete('/consults/:id', async (req, res) => {
    return consultaController.deletarConsulta(req, res)
})