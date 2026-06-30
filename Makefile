install:
	cd backend && pnpm install
	cd frontend && pnpm install

dev:
	docker compose up --build

up:
	docker compose up -d postgres backend frontend

down:
	docker compose down

logs:
	docker compose logs -f

db-push:
	cd backend && pnpm run db:push

db-migrate:
	cd backend && pnpm run db:migrate

db-generate:
	cd backend && pnpm run db:generate

db-seed:
	cd backend && pnpm run db:seed

db-studio:
	cd backend && pnpm run db:studio

lint:
	cd backend && pnpm run lint

test:
	cd backend && pnpm run test

build:
	cd backend && pnpm run build
	cd frontend && pnpm run build
