-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateEnum
CREATE TYPE "Role" AS ENUM ('USER', 'ADMIN');

-- CreateEnum
CREATE TYPE "NotificationType" AS ENUM ('SYSTEM', 'ANNOUNCEMENT', 'COURSE', 'TRYOUT', 'TRANSACTION', 'DISCUSSION');

-- CreateEnum
CREATE TYPE "CoinTransactionType" AS ENUM ('TOPUP', 'REWARD', 'TRYOUT_FEE', 'PURCHASE', 'DEDUCTION', 'REFUND');

-- CreateEnum
CREATE TYPE "PaymentStatus" AS ENUM ('PENDING', 'SUCCESS', 'FAILED', 'EXPIRED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "MembershipPlanType" AS ENUM ('INDIVIDUAL', 'GROUP');

-- CreateEnum
CREATE TYPE "LessonBlockType" AS ENUM ('TEXT', 'IMAGE', 'VIDEO', 'CODE', 'CALLOUT');

-- CreateEnum
CREATE TYPE "QuestionType" AS ENUM ('MULTIPLE_CHOICE', 'COMPLEX_MULTIPLE_CHOICE', 'ESSAY');

-- CreateEnum
CREATE TYPE "TryoutAttemptStatus" AS ENUM ('ONGOING', 'SUBMITTED', 'EVALUATED');

-- CreateEnum
CREATE TYPE "DiscussionCategory" AS ENUM ('GENERAL', 'TRYOUT_QUESTION', 'COURSE_LESSON');

-- CreateTable
CREATE TABLE "users" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password_hash" TEXT NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'USER',
    "status" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_profiles" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    "full_name" TEXT NOT NULL,
    "avatar_url" TEXT,
    "no_handphone" TEXT,
    "bio" TEXT,
    "grade_level" TEXT,
    "reputation_points" INTEGER NOT NULL DEFAULT 0,
    "school_name" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "user_profiles_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_notifications" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "recipient_id" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "notification_type" "NotificationType" NOT NULL,
    "target_url" TEXT,
    "is_read" BOOLEAN NOT NULL DEFAULT false,
    "read_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_notifications_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "coin_wallets" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    "balance" DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    "locked_balance" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "coin_wallets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "coin_transactions" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "wallet_id" INTEGER NOT NULL,
    "amount" INTEGER NOT NULL,
    "transaction_type" "CoinTransactionType" NOT NULL,
    "description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "coin_transactions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "coin_packages" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "package_name" TEXT NOT NULL,
    "coin_amount" INTEGER NOT NULL,
    "price_idr" INTEGER NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "coin_packages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "top_up_payments" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "wallet_id" INTEGER NOT NULL,
    "package_id" INTEGER NOT NULL,
    "payment_gateway_ref" TEXT,
    "payment_method" TEXT,
    "total_price" INTEGER NOT NULL,
    "payment_url" TEXT,
    "status" "PaymentStatus" NOT NULL DEFAULT 'PENDING',
    "paid_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "top_up_payments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "membership_plans" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "plan_name" TEXT NOT NULL,
    "plan_type" "MembershipPlanType" NOT NULL DEFAULT 'INDIVIDUAL',
    "max_members" INTEGER NOT NULL DEFAULT 1,
    "duration_days" INTEGER NOT NULL DEFAULT 30,
    "price_idr" INTEGER NOT NULL,
    "bonus_coin_per_member" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "membership_plans_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "courses" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "thumbnail_url" TEXT,
    "level" TEXT NOT NULL,
    "is_free" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "courses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "course_modules" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "course_id" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "order_index" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "course_modules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "lesson_materials" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "module_id" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "estimated_read_minutes" INTEGER NOT NULL DEFAULT 0,
    "order_index" INTEGER NOT NULL DEFAULT 0,
    "is_preview_free" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "lesson_materials_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "lesson_content_blocks" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "lesson_id" INTEGER NOT NULL,
    "block_type" "LessonBlockType" NOT NULL,
    "text_content" TEXT,
    "media_url" TEXT,
    "caption" TEXT,
    "order_index" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "lesson_content_blocks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_lesson_progresses" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    "lesson_id" INTEGER NOT NULL,
    "is_completed" BOOLEAN NOT NULL DEFAULT false,
    "last_watched_second" INTEGER NOT NULL DEFAULT 0,
    "completed_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_lesson_progresses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "learning_programs" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "description" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "learning_programs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tryout_packages" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "program_id" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "total_duration_minutes" INTEGER NOT NULL,
    "is_free" BOOLEAN NOT NULL DEFAULT false,
    "start_time" TIMESTAMP(3),
    "end_time" TIMESTAMP(3),
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "tryout_packages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tryout_subtests" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "package_id" INTEGER NOT NULL,
    "subtest_name" TEXT NOT NULL,
    "duration_minutes" INTEGER NOT NULL,
    "question_count" INTEGER NOT NULL DEFAULT 0,
    "order_index" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "tryout_subtests_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tryout_questions" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "subtest_id" INTEGER NOT NULL,
    "question_text" TEXT NOT NULL,
    "image_url" TEXT,
    "question_type" "QuestionType" NOT NULL DEFAULT 'MULTIPLE_CHOICE',
    "explanation_text" TEXT,
    "difficulty_weight" DOUBLE PRECISION NOT NULL DEFAULT 1.0,
    "order_index" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "tryout_questions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tryout_options" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "question_id" INTEGER NOT NULL,
    "option_label" TEXT NOT NULL,
    "option_text" TEXT NOT NULL,
    "image_url" TEXT,
    "is_correct" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "tryout_options_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_tryout_attempts" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "user_id" INTEGER NOT NULL,
    "package_id" INTEGER NOT NULL,
    "status" "TryoutAttemptStatus" NOT NULL DEFAULT 'ONGOING',
    "total_score" DOUBLE PRECISION NOT NULL DEFAULT 0.0,
    "total_correct" INTEGER NOT NULL DEFAULT 0,
    "total_wrong" INTEGER NOT NULL DEFAULT 0,
    "started_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "finished_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_tryout_attempts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_tryout_answers" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "attempt_id" INTEGER NOT NULL,
    "question_id" INTEGER NOT NULL,
    "selected_option_id" INTEGER,
    "is_doubtful" BOOLEAN NOT NULL DEFAULT false,
    "is_correct" BOOLEAN NOT NULL DEFAULT false,
    "answered_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "user_tryout_answers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "discussion_threads" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "author_id" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "category" "DiscussionCategory" NOT NULL DEFAULT 'GENERAL',
    "tryout_question_id" INTEGER,
    "lesson_id" INTEGER,
    "bounty_coins" INTEGER NOT NULL DEFAULT 0,
    "is_resolved" BOOLEAN NOT NULL DEFAULT false,
    "best_reply_id" INTEGER,
    "view_count" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "discussion_threads_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "discussion_replies" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "thread_id" INTEGER NOT NULL,
    "author_id" INTEGER NOT NULL,
    "parent_reply_id" INTEGER,
    "content" TEXT NOT NULL,
    "is_best_answer" BOOLEAN NOT NULL DEFAULT false,
    "upvote_count" INTEGER NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "discussion_replies_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "discussion_votes" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "reply_id" INTEGER NOT NULL,
    "user_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "discussion_votes_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "global_chat_messages" (
    "id" SERIAL NOT NULL,
    "uuid" TEXT NOT NULL,
    "sender_id" INTEGER NOT NULL,
    "room" TEXT NOT NULL DEFAULT 'GLOBAL',
    "message" TEXT NOT NULL,
    "reply_to_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "deleted_at" TIMESTAMP(3),

    CONSTRAINT "global_chat_messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_uuid_key" ON "users"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "users_username_key" ON "users"("username");

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "user_profiles_uuid_key" ON "user_profiles"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "user_profiles_user_id_key" ON "user_profiles"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_notifications_uuid_key" ON "user_notifications"("uuid");

-- CreateIndex
CREATE INDEX "user_notifications_recipient_id_is_read_idx" ON "user_notifications"("recipient_id", "is_read");

-- CreateIndex
CREATE UNIQUE INDEX "coin_wallets_uuid_key" ON "coin_wallets"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "coin_wallets_user_id_key" ON "coin_wallets"("user_id");

-- CreateIndex
CREATE UNIQUE INDEX "coin_transactions_uuid_key" ON "coin_transactions"("uuid");

-- CreateIndex
CREATE INDEX "coin_transactions_wallet_id_idx" ON "coin_transactions"("wallet_id");

-- CreateIndex
CREATE UNIQUE INDEX "coin_packages_uuid_key" ON "coin_packages"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "top_up_payments_uuid_key" ON "top_up_payments"("uuid");

-- CreateIndex
CREATE INDEX "top_up_payments_wallet_id_idx" ON "top_up_payments"("wallet_id");

-- CreateIndex
CREATE UNIQUE INDEX "membership_plans_uuid_key" ON "membership_plans"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "courses_uuid_key" ON "courses"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "courses_slug_key" ON "courses"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "course_modules_uuid_key" ON "course_modules"("uuid");

-- CreateIndex
CREATE INDEX "course_modules_course_id_order_index_idx" ON "course_modules"("course_id", "order_index");

-- CreateIndex
CREATE UNIQUE INDEX "lesson_materials_uuid_key" ON "lesson_materials"("uuid");

-- CreateIndex
CREATE INDEX "lesson_materials_module_id_order_index_idx" ON "lesson_materials"("module_id", "order_index");

-- CreateIndex
CREATE UNIQUE INDEX "lesson_content_blocks_uuid_key" ON "lesson_content_blocks"("uuid");

-- CreateIndex
CREATE INDEX "lesson_content_blocks_lesson_id_order_index_idx" ON "lesson_content_blocks"("lesson_id", "order_index");

-- CreateIndex
CREATE UNIQUE INDEX "user_lesson_progresses_uuid_key" ON "user_lesson_progresses"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "user_lesson_progresses_user_id_lesson_id_key" ON "user_lesson_progresses"("user_id", "lesson_id");

-- CreateIndex
CREATE UNIQUE INDEX "learning_programs_uuid_key" ON "learning_programs"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "learning_programs_name_key" ON "learning_programs"("name");

-- CreateIndex
CREATE UNIQUE INDEX "learning_programs_slug_key" ON "learning_programs"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "tryout_packages_uuid_key" ON "tryout_packages"("uuid");

-- CreateIndex
CREATE INDEX "tryout_packages_program_id_idx" ON "tryout_packages"("program_id");

-- CreateIndex
CREATE UNIQUE INDEX "tryout_subtests_uuid_key" ON "tryout_subtests"("uuid");

-- CreateIndex
CREATE INDEX "tryout_subtests_package_id_order_index_idx" ON "tryout_subtests"("package_id", "order_index");

-- CreateIndex
CREATE UNIQUE INDEX "tryout_questions_uuid_key" ON "tryout_questions"("uuid");

-- CreateIndex
CREATE INDEX "tryout_questions_subtest_id_order_index_idx" ON "tryout_questions"("subtest_id", "order_index");

-- CreateIndex
CREATE UNIQUE INDEX "tryout_options_uuid_key" ON "tryout_options"("uuid");

-- CreateIndex
CREATE INDEX "tryout_options_question_id_idx" ON "tryout_options"("question_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_tryout_attempts_uuid_key" ON "user_tryout_attempts"("uuid");

-- CreateIndex
CREATE INDEX "user_tryout_attempts_user_id_package_id_idx" ON "user_tryout_attempts"("user_id", "package_id");

-- CreateIndex
CREATE UNIQUE INDEX "user_tryout_answers_uuid_key" ON "user_tryout_answers"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "user_tryout_answers_attempt_id_question_id_key" ON "user_tryout_answers"("attempt_id", "question_id");

-- CreateIndex
CREATE UNIQUE INDEX "discussion_threads_uuid_key" ON "discussion_threads"("uuid");

-- CreateIndex
CREATE INDEX "discussion_threads_category_created_at_idx" ON "discussion_threads"("category", "created_at");

-- CreateIndex
CREATE INDEX "discussion_threads_tryout_question_id_idx" ON "discussion_threads"("tryout_question_id");

-- CreateIndex
CREATE INDEX "discussion_threads_lesson_id_idx" ON "discussion_threads"("lesson_id");

-- CreateIndex
CREATE UNIQUE INDEX "discussion_replies_uuid_key" ON "discussion_replies"("uuid");

-- CreateIndex
CREATE INDEX "discussion_replies_thread_id_created_at_idx" ON "discussion_replies"("thread_id", "created_at");

-- CreateIndex
CREATE UNIQUE INDEX "discussion_votes_uuid_key" ON "discussion_votes"("uuid");

-- CreateIndex
CREATE UNIQUE INDEX "discussion_votes_reply_id_user_id_key" ON "discussion_votes"("reply_id", "user_id");

-- CreateIndex
CREATE UNIQUE INDEX "global_chat_messages_uuid_key" ON "global_chat_messages"("uuid");

-- CreateIndex
CREATE INDEX "global_chat_messages_room_created_at_idx" ON "global_chat_messages"("room", "created_at");

-- AddForeignKey
ALTER TABLE "user_profiles" ADD CONSTRAINT "user_profiles_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_notifications" ADD CONSTRAINT "user_notifications_recipient_id_fkey" FOREIGN KEY ("recipient_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "coin_wallets" ADD CONSTRAINT "coin_wallets_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "coin_transactions" ADD CONSTRAINT "coin_transactions_wallet_id_fkey" FOREIGN KEY ("wallet_id") REFERENCES "coin_wallets"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "top_up_payments" ADD CONSTRAINT "top_up_payments_wallet_id_fkey" FOREIGN KEY ("wallet_id") REFERENCES "coin_wallets"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "top_up_payments" ADD CONSTRAINT "top_up_payments_package_id_fkey" FOREIGN KEY ("package_id") REFERENCES "coin_packages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "course_modules" ADD CONSTRAINT "course_modules_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lesson_materials" ADD CONSTRAINT "lesson_materials_module_id_fkey" FOREIGN KEY ("module_id") REFERENCES "course_modules"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "lesson_content_blocks" ADD CONSTRAINT "lesson_content_blocks_lesson_id_fkey" FOREIGN KEY ("lesson_id") REFERENCES "lesson_materials"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_lesson_progresses" ADD CONSTRAINT "user_lesson_progresses_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_lesson_progresses" ADD CONSTRAINT "user_lesson_progresses_lesson_id_fkey" FOREIGN KEY ("lesson_id") REFERENCES "lesson_materials"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tryout_packages" ADD CONSTRAINT "tryout_packages_program_id_fkey" FOREIGN KEY ("program_id") REFERENCES "learning_programs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tryout_subtests" ADD CONSTRAINT "tryout_subtests_package_id_fkey" FOREIGN KEY ("package_id") REFERENCES "tryout_packages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tryout_questions" ADD CONSTRAINT "tryout_questions_subtest_id_fkey" FOREIGN KEY ("subtest_id") REFERENCES "tryout_subtests"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tryout_options" ADD CONSTRAINT "tryout_options_question_id_fkey" FOREIGN KEY ("question_id") REFERENCES "tryout_questions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_tryout_attempts" ADD CONSTRAINT "user_tryout_attempts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_tryout_attempts" ADD CONSTRAINT "user_tryout_attempts_package_id_fkey" FOREIGN KEY ("package_id") REFERENCES "tryout_packages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_tryout_answers" ADD CONSTRAINT "user_tryout_answers_attempt_id_fkey" FOREIGN KEY ("attempt_id") REFERENCES "user_tryout_attempts"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_tryout_answers" ADD CONSTRAINT "user_tryout_answers_question_id_fkey" FOREIGN KEY ("question_id") REFERENCES "tryout_questions"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_tryout_answers" ADD CONSTRAINT "user_tryout_answers_selected_option_id_fkey" FOREIGN KEY ("selected_option_id") REFERENCES "tryout_options"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "discussion_threads" ADD CONSTRAINT "discussion_threads_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "discussion_threads" ADD CONSTRAINT "discussion_threads_tryout_question_id_fkey" FOREIGN KEY ("tryout_question_id") REFERENCES "tryout_questions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "discussion_threads" ADD CONSTRAINT "discussion_threads_lesson_id_fkey" FOREIGN KEY ("lesson_id") REFERENCES "lesson_materials"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "discussion_replies" ADD CONSTRAINT "discussion_replies_thread_id_fkey" FOREIGN KEY ("thread_id") REFERENCES "discussion_threads"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "discussion_replies" ADD CONSTRAINT "discussion_replies_author_id_fkey" FOREIGN KEY ("author_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "discussion_replies" ADD CONSTRAINT "discussion_replies_parent_reply_id_fkey" FOREIGN KEY ("parent_reply_id") REFERENCES "discussion_replies"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "discussion_votes" ADD CONSTRAINT "discussion_votes_reply_id_fkey" FOREIGN KEY ("reply_id") REFERENCES "discussion_replies"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "discussion_votes" ADD CONSTRAINT "discussion_votes_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "global_chat_messages" ADD CONSTRAINT "global_chat_messages_sender_id_fkey" FOREIGN KEY ("sender_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "global_chat_messages" ADD CONSTRAINT "global_chat_messages_reply_to_id_fkey" FOREIGN KEY ("reply_to_id") REFERENCES "global_chat_messages"("id") ON DELETE SET NULL ON UPDATE CASCADE;

