CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"username" varchar(24) NOT NULL,
	"username_normalized" varchar(24) NOT NULL,
	"hash" text NOT NULL,
	"algorithm" varchar(20) NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "users_username_normalized_unique_idx" ON "users" USING btree ("username_normalized");
