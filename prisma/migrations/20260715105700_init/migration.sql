-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "displayName" TEXT,
    "isBot" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WelcomeThread" (
    "threadTs" TEXT NOT NULL,
    "newcomerId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "WelcomeThread_pkey" PRIMARY KEY ("threadTs")
);

-- CreateTable
CREATE TABLE "WelcomeInteraction" (
    "id" TEXT NOT NULL,
    "threadTs" TEXT NOT NULL,
    "helperId" TEXT NOT NULL,
    "firstReplyAt" TIMESTAMP(3) NOT NULL,
    "replyCount" INTEGER NOT NULL DEFAULT 0,
    "isFirstReply" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "WelcomeInteraction_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Huddle" (
    "id" TEXT NOT NULL,
    "channelId" TEXT NOT NULL,
    "threadTs" TEXT NOT NULL,
    "startedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" TIMESTAMP(3),

    CONSTRAINT "Huddle_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "HuddleParticipant" (
    "id" TEXT NOT NULL,
    "huddleId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "joinedAt" TIMESTAMP(3) NOT NULL,
    "leftAt" TIMESTAMP(3),

    CONSTRAINT "HuddleParticipant_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "WelcomeInteraction_threadTs_helperId_key" ON "WelcomeInteraction"("threadTs", "helperId");
