import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { FaPills, FaPlus, FaEdit, FaTrashAlt } from 'react-icons/fa'
import Modal from '../../components/Modal'
import MedicationForm from '../../components/MedicationForm'

const MedicationStock = () => {
    const [medications, setMedications] = useState([])
    const [searchTerm, setSearchTerm] = useState("")
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedMedication, setSelectedMedication] = useState(null)
    const [isSaving, setIsSaving] = useState(false)

    const fetchMedications = async () => {
        try {
            const response = await axios.get("http://localhost:3000/medications")
            setMedications(response.data)
        } catch (error) {
            console.error("Erro ao carregar o estoque de medicamentos", error)
            toast.error("Erro ao carregar o estoque de medicamentos", {
                autoClose: 2000,
                hideProgressBar: true
            })
        }
    }

    useEffect(() => {
        fetchMedications()
    }, [])

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value)
    }

    const filteredMedications = medications.filter((med) => {
        const query = searchTerm.toLowerCase()
        return (
            med.name.toLowerCase().includes(query) ||
            med.brand.toLowerCase().includes(query) ||
            med.manufacturer.toLowerCase().includes(query)
        )
    })

    const handleOpenAddModal = () => {
        setSelectedMedication(null)
        setIsModalOpen(true)
    }

    const handleOpenEditModal = (medication) => {
        setSelectedMedication(medication)
        setIsModalOpen(true)
    }

    const handleCloseModal = () => {
        setIsModalOpen(false)
        setSelectedMedication(null)
    }

    const handleFormSubmit = async (formData) => {
        setIsSaving(true)
        try {
            if (selectedMedication) {
                // Edit mode
                await axios.put(`http://localhost:3000/medications/${selectedMedication.id}`, formData)
                toast.success("Medicamento atualizado com sucesso!", {
                    autoClose: 2000,
                    hideProgressBar: true
                })
            } else {
                // Add mode
                await axios.post("http://localhost:3000/medications", formData)
                toast.success("Medicamento cadastrado com sucesso!", {
                    autoClose: 2000,
                    hideProgressBar: true
                })
            }
            fetchMedications()
            handleCloseModal()
        } catch (error) {
            console.error("Erro ao salvar medicamento", error)
            toast.error("Erro ao salvar medicamento. Verifique a conexão com o servidor.", {
                autoClose: 2000,
                hideProgressBar: true
            })
        } finally {
            setIsSaving(false)
        }
    }

    const handleDelete = async (id, name) => {
        if (window.confirm(`Tem certeza que deseja excluir o medicamento ${name}?`)) {
            try {
                await axios.delete(`http://localhost:3000/medications/${id}`)
                toast.success("Medicamento excluído com sucesso!", {
                    autoClose: 2000,
                    hideProgressBar: true
                })
                fetchMedications()
            } catch (error) {
                console.error("Erro ao excluir medicamento", error)
                toast.error("Erro ao excluir o medicamento.", {
                    autoClose: 2000,
                    hideProgressBar: true
                })
            }
        }
    }

    const formatDate = (dateString) => {
        if (!dateString) return ""
        const parts = dateString.split("-")
        if (parts.length === 3) {
            return `${parts[2]}/${parts[1]}/${parts[0]}`
        }
        return dateString
    }

    const getStatusBadge = (dateString) => {
        if (!dateString) return null
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        
        // Parse dateString correctly without timezone offsets causing issues
        const [year, month, day] = dateString.split("-").map(Number)
        const expDate = new Date(year, month - 1, day)

        if (expDate < today) {
            return <span className="px-2 py-1 text-xs font-semibold text-red-800 bg-red-100 rounded-full">Vencido</span>
        }

        const timeDiff = expDate.getTime() - today.getTime()
        const daysDiff = timeDiff / (1000 * 3600 * 24)

        if (daysDiff <= 30) {
            return <span className="px-2 py-1 text-xs font-semibold text-yellow-800 bg-yellow-100 rounded-full">Vence em breve</span>
        }

        return <span className="px-2 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full">Regular</span>
    }

    return (
        <div className="p-6 bg-white shadow rounded-2xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-cyan-800 flex items-center gap-2">
                        <FaPills /> Estoque de Medicamentos
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Gerencie os remédios disponíveis, marcas, fabricantes e validades.
                    </p>
                </div>
                <button
                    onClick={handleOpenAddModal}
                    className="flex items-center gap-2 bg-cyan-700 hover:bg-cyan-600 text-white font-medium px-4 py-2 rounded-lg transition duration-200 cursor-pointer"
                >
                    <FaPlus size={14} /> Cadastrar Medicamento
                </button>
            </div>

            {/* Filtros e Busca */}
            <div className="mb-6 flex flex-col sm:flex-row gap-3 items-center justify-between">
                <div className="w-full sm:w-80">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={handleSearchChange}
                        placeholder="Buscar por nome, marca ou fabricante..."
                        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-cyan-600 outline-none"
                    />
                </div>
                <div className="text-sm text-gray-500 w-full sm:w-auto text-right">
                    Total: {filteredMedications.length} medicamento{filteredMedications.length !== 1 ? 's' : ''}
                </div>
            </div>

            {/* Listagem */}
            <div className="overflow-x-auto border rounded-xl">
                <table className="w-full text-sm text-left text-gray-500">
                    <thead className="text-xs text-cyan-800 uppercase bg-gray-50 border-b">
                        <tr>
                            <th scope="col" className="px-6 py-4 font-semibold">Nome</th>
                            <th scope="col" className="px-6 py-4 font-semibold">Marca</th>
                            <th scope="col" className="px-6 py-4 font-semibold">Fabricante</th>
                            <th scope="col" className="px-6 py-4 font-semibold text-center">Vencimento</th>
                            <th scope="col" className="px-6 py-4 font-semibold text-center">Status</th>
                            <th scope="col" className="px-6 py-4 font-semibold text-center">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMedications.length > 0 ? (
                            filteredMedications.map((med) => (
                                <tr key={med.id} className="bg-white border-b hover:bg-gray-50">
                                    <td className="px-6 py-4 font-medium text-gray-900">{med.name}</td>
                                    <td className="px-6 py-4">{med.brand}</td>
                                    <td className="px-6 py-4">{med.manufacturer}</td>
                                    <td className="px-6 py-4 text-center">{formatDate(med.expirationDate)}</td>
                                    <td className="px-6 py-4 text-center">{getStatusBadge(med.expirationDate)}</td>
                                    <td className="px-6 py-4 text-center">
                                        <div className="flex justify-center gap-3">
                                            <button
                                                onClick={() => handleOpenEditModal(med)}
                                                className="text-cyan-700 hover:text-cyan-900 cursor-pointer"
                                                title="Editar"
                                            >
                                                <FaEdit size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(med.id, med.name)}
                                                className="text-red-600 hover:text-red-800 cursor-pointer"
                                                title="Excluir"
                                            >
                                                <FaTrashAlt size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                                    Nenhum medicamento encontrado.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
                <h2 className="text-xl font-bold mb-4 text-cyan-800">
                    {selectedMedication ? "Editar Medicamento" : "Cadastrar Novo Medicamento"}
                </h2>
                <MedicationForm
                    medication={selectedMedication}
                    onSubmit={handleFormSubmit}
                    onClose={handleCloseModal}
                    isSaving={isSaving}
                />
            </Modal>
        </div>
    )
}

export default MedicationStock
