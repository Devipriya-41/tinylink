CREATE TABLE "links" (
	"id" serial PRIMARY KEY NOT NULL,
	"code" varchar(8) NOT NULL,
	"original_url" text NOT NULL,
	"clicks" integer DEFAULT 0,
	"created_at" timestamp DEFAULT now(),
	"last_clicked" timestamp,
	CONSTRAINT "links_code_unique" UNIQUE("code")
);
