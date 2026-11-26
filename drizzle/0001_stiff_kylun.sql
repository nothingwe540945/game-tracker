ALTER TABLE "games" ALTER COLUMN "meta_score" DROP NOT NULL;--> statement-breakpoint
ALTER TABLE "games" ADD COLUMN "my_score" integer NOT NULL;