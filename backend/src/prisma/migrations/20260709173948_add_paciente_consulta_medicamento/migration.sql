-- CreateTable
CREATE TABLE "exame_paciente" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "time" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "laboratory" TEXT,
    "documentUrl" TEXT,
    "results" TEXT,
    "pacienteId" INTEGER NOT NULL,

    CONSTRAINT "exame_paciente_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "exame_paciente" ADD CONSTRAINT "exame_paciente_pacienteId_fkey" FOREIGN KEY ("pacienteId") REFERENCES "paciente"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
