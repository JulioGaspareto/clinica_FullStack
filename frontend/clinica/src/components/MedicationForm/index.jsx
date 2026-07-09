import React, { useState, useEffect } from 'react'

function MedicationForm({ medication, onSubmit, onClose, isSaving }) {
    const [formData, setFormData] = useState({
        name: "",
        brand: "",
        manufacturer: "",
        expirationDate: ""
    })

    useEffect(() => {
        if (medication) {
            setFormData({
                name: medication.name || "",
                brand: medication.brand || "",
                manufacturer: medication.manufacturer || "",
                expirationDate: medication.expirationDate || ""
            })
        } else {
            setFormData({
                name: "",
                brand: "",
                manufacturer: "",
                expirationDate: ""
            })
        }
    }, [medication])

    const handleInputChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!formData.name.trim() || !formData.brand.trim() || !formData.manufacturer.trim() || !formData.expirationDate) {
            return
        }
        onSubmit(formData)
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Nome do Medicamento *
                </label>
                <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-cyan-600 outline-none"
                    placeholder="Ex: Paracetamol"
                />
            </div>

            <div>
                <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-1">
                    Marca *
                </label>
                <input
                    type="text"
                    name="brand"
                    id="brand"
                    value={formData.brand}
                    onChange={handleInputChange}
                    required
                    className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-cyan-600 outline-none"
                    placeholder="Ex: Tylenol"
                />
            </div>

            <div>
                <label htmlFor="manufacturer" className="block text-sm font-medium text-gray-700 mb-1">
                    Fabricante *
                </label>
                <input
                    type="text"
                    name="manufacturer"
                    id="manufacturer"
                    value={formData.manufacturer}
                    onChange={handleInputChange}
                    required
                    className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-cyan-600 outline-none"
                    placeholder="Ex: Johnson & Johnson"
                />
            </div>

            <div>
                <label htmlFor="expirationDate" className="block text-sm font-medium text-gray-700 mb-1">
                    Data de Vencimento *
                </label>
                <input
                    type="date"
                    name="expirationDate"
                    id="expirationDate"
                    value={formData.expirationDate}
                    onChange={handleInputChange}
                    required
                    className="w-full border p-2 rounded-lg focus:ring-2 focus:ring-cyan-600 outline-none"
                />
            </div>

            <div className="flex justify-end gap-2 pt-2">
                <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 border rounded-lg hover:bg-gray-100 cursor-pointer"
                    disabled={isSaving}
                >
                    Cancelar
                </button>
                <button
                    type="submit"
                    className="px-4 py-2 bg-cyan-700 text-white rounded-lg hover:bg-cyan-600 cursor-pointer flex items-center justify-center min-w-[80px]"
                    disabled={isSaving}
                >
                    {isSaving ? "Salvando..." : "Salvar"}
                </button>
            </div>
        </form>
    )
}

export default MedicationForm
