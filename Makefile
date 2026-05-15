.PHONY: composer-install composer-update composer-lock-sync backend-shell migrate seed clear-cache

# Run Composer inside the PHP container (no global PHP/Composer needed on your Mac).
composer-install:
	docker compose run --rm backend-php composer install --no-interaction --prefer-dist

composer-update:
	docker compose run --rm backend-php composer update --no-interaction

# If composer.json was replaced or the lock is corrupt / out of sync, back up the lock and regenerate.
composer-lock-sync:
	test -f backend/composer.lock && mv backend/composer.lock backend/composer.lock.bak || true
	docker compose run --rm backend-php composer install --no-interaction --prefer-dist

backend-shell:
	docker compose exec backend-php sh

migrate:
	docker compose exec backend-php php artisan migrate --force

seed:
	docker compose exec backend-php php artisan db:seed --force

clear-cache:
	docker compose exec backend-php php artisan optimize:clear
