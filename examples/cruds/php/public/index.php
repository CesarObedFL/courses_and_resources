<?php
$method = $_SERVER['REQUEST_METHOD'];
$path   = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);

$base = '/courses_and_resources/examples/cruds/php/public';

if (preg_match('#^' . preg_quote($base, '#') . '/api/rows(?:/(\d+))?$#', $path, $m)) {
    $id = $m[1] ?? null;
    $controller = new ComputersController();

    match ($method) {
        'POST'   => $controller->create(),
        'GET'    => $controller->read($id),
        'PUT'    => $controller->update($id),
        'DELETE' => $controller->delete($id),
        default  => http_response_code(405),
    };
    exit;
}