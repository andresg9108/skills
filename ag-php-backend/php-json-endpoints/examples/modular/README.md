# Modular inventory preview

Copy this fixture to a scratch directory. With PHP 8.3+ and Composer, rename `composer.json.example` to `composer.json` and run `composer install`. Use separate terminals (or start the server in the background):

```sh
export DEMO_SIGNING_KEY="$(php -r 'echo bin2hex(random_bytes(32));')"
token="$(php -r 'require "require.php"; echo issueToken("reader-1");')"
php -S 127.0.0.1:8085 &
server=$!
curl -i -H "Authorization: Bearer $token" -H 'Content-Type: application/json' \
  -d '{"quantity":2}' http://127.0.0.1:8085/load.php
kill "$server"
```

Wait for the server to start before sending requests. Expect `200` with `response.remaining: 3`; a missing or expired token returns `401`, malformed JSON returns `400`, and invalid quantity returns `422`. The built-in PHP server uses `/load.php` directly. Apache can use the directory URL with `mod_rewrite` and overrides enabled; verify the host forwards `Authorization` to PHP. Expose only intended entry points, keep secrets outside the document root, and connect token issuance to a real authenticated login. This preview writes no data.
