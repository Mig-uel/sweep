CREATE TABLE "camera_types" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" text NOT NULL UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL
);
--> statement-breakpoint
ALTER TABLE "camera_types" ENABLE ROW LEVEL SECURITY;--> statement-breakpoint
ALTER TABLE "cameras" ADD COLUMN "camera_type_id" uuid NOT NULL;--> statement-breakpoint
ALTER TABLE "cameras" ADD CONSTRAINT "cameras_camera_type_id_fkey" FOREIGN KEY ("camera_type_id") REFERENCES "camera_types"("id") ON DELETE RESTRICT ON UPDATE CASCADE;--> statement-breakpoint
CREATE POLICY "Authenticated users can access camera_types" ON "camera_types" AS PERMISSIVE FOR ALL TO "authenticated" USING (true) WITH CHECK (true);