/*
  Warnings:

  - Changed the type of `semester` on the `notes` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "semesterType" AS ENUM ('Semester1', 'Semester2');

-- AlterTable
ALTER TABLE "notes" DROP COLUMN "semester",
ADD COLUMN     "semester" "semesterType" NOT NULL;
