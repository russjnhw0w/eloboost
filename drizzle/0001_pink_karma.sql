CREATE TABLE `boost_orders` (
	`id` int AUTO_INCREMENT NOT NULL,
	`user_id` int NOT NULL,
	`service_id` int NOT NULL,
	`steam_id` varchar(64) NOT NULL,
	`steam_username` varchar(128),
	`account_password` varchar(255),
	`notes` text,
	`status` enum('pending','payment_pending','in_progress','completed','cancelled') NOT NULL DEFAULT 'pending',
	`price_usd` int NOT NULL,
	`stripe_payment_id` varchar(255),
	`completedAt` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `boost_orders_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `boost_services` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(128) NOT NULL,
	`description` text,
	`from_rank_id` int NOT NULL,
	`to_rank_id` int NOT NULL,
	`price_usd` int NOT NULL,
	`estimated_days` int NOT NULL,
	`active` int NOT NULL DEFAULT 1,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `boost_services_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `cs_ranks` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(64) NOT NULL,
	`displayName` varchar(64) NOT NULL,
	`order` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `cs_ranks_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `order_uploads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`order_id` int NOT NULL,
	`file_name` varchar(255) NOT NULL,
	`file_key` varchar(255) NOT NULL,
	`file_url` varchar(512) NOT NULL,
	`file_type` varchar(64) NOT NULL,
	`file_size` int NOT NULL,
	`uploaded_by` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `order_uploads_id` PRIMARY KEY(`id`)
);
