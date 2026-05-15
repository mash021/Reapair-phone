FROM php:8.3-fpm-alpine

RUN apk add --no-cache \
    bash \
    git \
    icu-dev \
    libpq-dev \
    libzip-dev \
    unzip \
  && docker-php-ext-configure intl \
  && docker-php-ext-install intl pdo pdo_pgsql pcntl zip \
  && rm -rf /tmp/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

COPY docker/php/docker-entrypoint.sh /usr/local/bin/docker-entrypoint.sh
RUN chmod +x /usr/local/bin/docker-entrypoint.sh

# Nginx (other container) connects on TCP :9000. Default pool may bind 127.0.0.1 or restrict clients → 502.
RUN for f in /usr/local/etc/php-fpm.d/*.conf; do \
      [ -f "$f" ] || continue; \
      sed -i \
        -e 's/^listen = 127\.0\.0\.1:9000$/listen = 0.0.0.0:9000/' \
        -e 's/^listen = \[::1\]:9000$/listen = 0.0.0.0:9000/' \
        "$f" || true; \
      sed -i \
        -e 's/^listen.allowed_clients = 127\.0\.0\.1$/;listen.allowed_clients = 127.0.0.1/' \
        -e 's/^listen.allowed_clients=127\.0\.0\.1$/;listen.allowed_clients=127.0.0.1/' \
        "$f" || true; \
    done

ENTRYPOINT ["docker-entrypoint.sh"]
CMD ["php-fpm"]
