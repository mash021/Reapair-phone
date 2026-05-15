#!/bin/sh
set -e

cd /var/www/html

if [ -f composer.json ] && [ -s composer.json ] && [ ! -f vendor/autoload.php ]; then
  composer install --no-interaction --prefer-dist --optimize-autoloader
fi

exec docker-php-entrypoint "$@"
