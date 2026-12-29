CREATE TABLE `trees` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL,
	`deleted_at` text,
	`name` text NOT NULL,
	`species` text,
	`birth_year` integer,
	`status` text DEFAULT 'alive' NOT NULL,
	`status_cause` text,
	`notes` text
);
