-- CreateTable
CREATE TABLE "user_profile" (
    "userId" UUID NOT NULL,
    "goal" VARCHAR(20) NOT NULL,
    "experience" VARCHAR(20) NOT NULL,
    "days" INTEGER NOT NULL,
    "sessions" INTEGER NOT NULL,
    "equipment" VARCHAR(20) NOT NULL,
    "split" VARCHAR(20) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_profile_pkey" PRIMARY KEY ("userId")
);
