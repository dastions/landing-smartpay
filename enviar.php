<?php
// Recibe el formulario de contacto de la web SmartPay y lo envía por correo.
// Funciona en cualquier hosting con PHP y la función mail() activa.
// Si el hosting no tiene PHP, la web lo detecta y abre el correo del visitante (como antes).

$DESTINO   = 'info@dastions.com';             // a quién llegan los contactos
$REMITENTE = 'web@appsmartpay.com';           // PROVISIONAL: un buzón del propio dominio de la web

header('Content-Type: application/json; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo '{"ok":false}'; exit; }

// Trampa para robots: este campo va oculto; si viene relleno, se descarta sin avisar
if (!empty($_POST['web'])) { echo '{"ok":true}'; exit; }

$c = function ($k, $max = 200) { return trim(mb_substr(str_replace(["\r", "\n"], ' ', (string)($_POST[$k] ?? '')), 0, $max)); };
$nombre = $c('nombre'); $empresa = $c('empresa'); $email = $c('email'); $tel = $c('telefono', 40);
$interes = $c('interes'); $idioma = $c('idioma', 5); $pagina = $c('pagina', 300);
$mensaje = trim(mb_substr((string)($_POST['mensaje'] ?? ''), 0, 5000));

if ($nombre === '' || $mensaje === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(422); echo '{"ok":false,"error":"campos"}'; exit;
}

$asunto = 'Interés SmartPay · ' . ($interes ?: 'Contacto web');
$cuerpo = "Nombre: $nombre\nEmpresa / organización: " . ($empresa ?: '-') . "\nEmail: $email\nTeléfono: " . ($tel ?: '-') .
          "\nInterés principal: $interes\nIdioma: " . strtoupper($idioma) . "\nPágina: $pagina\n\n$mensaje\n";
$cab = "From: SmartPay web <$REMITENTE>\r\nReply-To: $nombre <$email>\r\nContent-Type: text/plain; charset=UTF-8\r\n";

$ok = mail($DESTINO, '=?UTF-8?B?' . base64_encode($asunto) . '?=', $cuerpo, $cab);
if (!$ok) http_response_code(500);
echo json_encode(['ok' => $ok]);
