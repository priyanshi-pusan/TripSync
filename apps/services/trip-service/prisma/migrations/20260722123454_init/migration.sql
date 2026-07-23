-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('OWNER', 'COLLABORATOR', 'VIEWER');

-- CreateEnum
CREATE TYPE "public"."InviteRole" AS ENUM ('COLLABORATOR', 'VIEWER');

-- CreateEnum
CREATE TYPE "public"."SplitType" AS ENUM ('EQUAL', 'PERCENTAGE', 'CUSTOM');

-- CreateEnum
CREATE TYPE "public"."ActivityCategory" AS ENUM ('ACCOMMODATION', 'FOOD', 'TRANSPORT', 'SIGHTSEEING', 'ACTIVITY', 'OTHER');

-- CreateEnum
CREATE TYPE "public"."MediaType" AS ENUM ('IMAGE', 'DOCUMENT');

-- CreateEnum
CREATE TYPE "public"."FeedAction" AS ENUM ('TRIP_CREATED', 'TRIP_UPDATED', 'MEMBER_JOINED', 'MEMBER_REMOVED', 'DAY_ADDED', 'ACTIVITY_ADDED', 'ACTIVITY_UPDATED', 'ACTIVITY_REMOVED', 'EXPENSE_ADDED', 'EXPENSE_UPDATED', 'SETTLEMENT_CREATED', 'SETTLEMENT_PAID');

-- CreateEnum
CREATE TYPE "public"."NotificationType" AS ENUM ('TRIP_INVITE', 'MEMBER_JOINED', 'EXPENSE_ADDED', 'SETTLEMENT_REQUEST', 'SETTLEMENT_PAID', 'DEPARTURE_REMINDER');

-- CreateTable
CREATE TABLE "public"."User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "avatarUrl" TEXT,
    "passwordHash" TEXT,
    "googleId" TEXT,
    "refreshToken" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "User_googleId_key" ON "public"."User"("googleId");
