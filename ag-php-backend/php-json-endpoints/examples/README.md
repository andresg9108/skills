# Stock reservation preview

Requires PHP 8.3+ and curl; no database or Composer dependencies. This preview has fictional inventory and does not modify state. Run `php -l index.php`, then start `php -S 127.0.0.1:8085` in this directory.

```sh
curl -i -H 'Content-Type: application/json' -d '{"quantity":2}' http://127.0.0.1:8085/
curl -i -H 'Content-Type: application/json' -d '{"quantity":"2"}' http://127.0.0.1:8085/
curl -i http://127.0.0.1:8085/
```

Expect 200 with `{"remaining":3}`, 422 because a string is not an integer, and 405 with `Allow: POST`. A malformed JSON document returns 400; quantity `6` returns 409. The PHP server is for local development only.
