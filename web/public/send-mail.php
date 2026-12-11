<?php
/**
 * Perfecplan - Hostinger Contact Form PHP Mail Handler
 * Domain: perfectplan.co.in
 * Recipient: pragati.sharma@perfectplan.co.in
 *
 * Lives in public/, so `next build` copies it verbatim into out/ and it is
 * deployed to Hostinger alongside the static HTML. The Next.js /api/contact
 * route cannot exist in a static export; src/components/ContactForm.tsx posts
 * here instead and expects the same JSON shape: { status, message }.
 */

// Set time zone
date_default_timezone_set('Asia/Kolkata');

$isAjax = !empty($_SERVER['HTTP_X_REQUESTED_WITH']) && strtolower($_SERVER['HTTP_X_REQUESTED_WITH']) === 'xmlhttprequest';
if ($isAjax || (isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false)) {
    header('Content-Type: application/json; charset=utf-8');
}

// Allow CORS if needed
$allowedDomains = ['perfectplan.co.in', 'www.perfectplan.co.in', 'perfecplan.in', 'www.perfecplan.in'];
$origin = isset($_SERVER['HTTP_ORIGIN']) ? parse_url($_SERVER['HTTP_ORIGIN'], PHP_URL_HOST) : '';
if (in_array($origin, $allowedDomains, true)) {
    header('Access-Control-Allow-Origin: ' . $_SERVER['HTTP_ORIGIN']);
}

// Only accept POST method
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    $errResponse = ['status' => 'error', 'message' => 'Invalid request method.'];
    if ($isAjax) {
        echo json_encode($errResponse);
        exit;
    }
    die('Invalid request method.');
}

// Extract input parameters (supports both $_POST and JSON payload)
$input = $_POST;
if (empty($input)) {
    $raw = file_get_contents('php://input');
    $input = json_decode($raw, true) ?? [];
}

$name    = isset($input['name']) ? trim(filter_var($input['name'], FILTER_SANITIZE_SPECIAL_CHARS)) : '';
$email   = isset($input['email']) ? trim(filter_var($input['email'], FILTER_SANITIZE_EMAIL)) : '';
$phone   = isset($input['phone']) ? trim(filter_var($input['phone'], FILTER_SANITIZE_SPECIAL_CHARS)) : '';
$event   = isset($input['event']) ? trim(filter_var($input['event'], FILTER_SANITIZE_SPECIAL_CHARS)) : 'General Inquiry';
$message = isset($input['message']) ? trim(filter_var($input['message'], FILTER_SANITIZE_SPECIAL_CHARS)) : 'N/A';

// Validate required fields
if (empty($name) || empty($email) || empty($message)) {
    $errResponse = ['status' => 'error', 'message' => 'Please fill in all required fields (Name, Email, Message).'];
    if ($isAjax) {
        echo json_encode($errResponse);
        exit;
    }
    die('Please fill in all required fields.');
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errResponse = ['status' => 'error', 'message' => 'Please provide a valid email address.'];
    if ($isAjax) {
        echo json_encode($errResponse);
        exit;
    }
    die('Please provide a valid email address.');
}

// 1. Save Lead to Backup File (Hostinger failsafe)
$leadFile = __DIR__ . '/../leads_backup.json';
if (!is_writable(dirname($leadFile))) {
    // Fall back to the web root only if the parent directory is read-only;
    // .htaccess blocks direct access to the file in that case.
    $leadFile = __DIR__ . '/leads_backup.json';
}
$leadData = [
    'timestamp' => date('Y-m-d H:i:s'),
    'name'      => $name,
    'email'     => $email,
    'phone'     => $phone,
    'event'     => $event,
    'message'   => $message,
    'ip'        => $_SERVER['REMOTE_ADDR'] ?? 'Unknown'
];

$existingLeads = [];
if (file_exists($leadFile)) {
    $content = file_get_contents($leadFile);
    $existingLeads = json_decode($content, true) ?? [];
}
$existingLeads[] = $leadData;
@file_put_contents($leadFile, json_encode($existingLeads, JSON_PRETTY_PRINT), LOCK_EX);

// 2. Configure Email Parameters
$to          = 'pragati.sharma@perfectplan.co.in';
$fromEmail   = 'noreply@perfectplan.co.in';
$subject     = "💍 New Event Inquiry: {$name} ({$event})";

// HTML Email Body with Shaadi Season Theme
$emailBody = "
<!DOCTYPE html>
<html>
<head>
    <meta charset='utf-8'>
    <style>
        body { font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #FFFDF8; margin: 0; padding: 20px; color: #4A2C2C; }
        .card { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(139,26,43,0.1); border: 1px solid #FFE8EC; }
        .header { background: linear-gradient(135deg, #8B1A2B 0%, #C41E3A 100%); padding: 30px 20px; text-align: center; color: #ffffff; }
        .header h1 { margin: 0; font-size: 24px; font-weight: 700; letter-spacing: 1px; }
        .header p { margin: 6px 0 0; font-size: 14px; color: #F5D0D6; }
        .content { padding: 30px 24px; }
        .field { margin-bottom: 20px; }
        .label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: #8B1A2B; font-weight: 700; margin-bottom: 4px; display: block; }
        .value { font-size: 16px; color: #2B1B17; font-weight: 500; background: #FFF0F2; padding: 10px 14px; border-radius: 8px; border-left: 3px solid #C9A96E; }
        .footer { background-color: #FFF0F2; padding: 16px; text-align: center; font-size: 12px; color: #8A6A6A; border-top: 1px solid #FFE8EC; }
    </style>
</head>
<body>
    <div class='card'>
        <div class='header'>
            <h1>✦ Perfecplan Inquiry ✦</h1>
            <p>New Shaadi Season & Event Lead from Website</p>
        </div>
        <div class='content'>
            <div class='field'>
                <span class='label'>Client Name</span>
                <div class='value'>" . htmlspecialchars($name) . "</div>
            </div>
            <div class='field'>
                <span class='label'>Email Address</span>
                <div class='value'><a href='mailto:" . htmlspecialchars($email) . "' style='color:#8B1A2B; text-decoration:none;'>" . htmlspecialchars($email) . "</a></div>
            </div>
            <div class='field'>
                <span class='label'>Phone Number</span>
                <div class='value'>" . (!empty($phone) ? htmlspecialchars($phone) : 'Not Provided') . "</div>
            </div>
            <div class='field'>
                <span class='label'>Event Type</span>
                <div class='value'>" . htmlspecialchars($event) . "</div>
            </div>
            <div class='field'>
                <span class='label'>Message / Dream Event Details</span>
                <div class='value' style='white-space: pre-wrap;'>" . htmlspecialchars($message) . "</div>
            </div>
        </div>
        <div class='footer'>
            Submitted on " . date('d M Y \a\t h:i A') . " IST via perfectplan.co.in
        </div>
    </div>
</body>
</html>
";

// Headers
$headers   = [];
$headers[] = 'MIME-Version: 1.0';
$headers[] = 'Content-type: text/html; charset=utf-8';
$headers[] = 'From: Perfecplan Website <' . $fromEmail . '>';
$headers[] = 'Reply-To: ' . $name . ' <' . $email . '>';
$headers[] = 'X-Mailer: PHP/' . phpversion();

// Send Mail
$mailSent = @mail($to, $subject, $emailBody, implode("\r\n", $headers));

if ($mailSent) {
    $response = [
        'status'  => 'success',
        'message' => 'Thank you! Your message has been sent successfully. Pragati will get back to you shortly.'
    ];
} else {
    error_log('[send-mail] mail() rejected the message for ' . $email);
    $response = [
        'status'  => 'error',
        'message' => 'We could not send your message right now. Please WhatsApp us on +91 99109 47123 - we reply within the hour.'
    ];
}

if ($isAjax) {
    echo json_encode($response);
    exit;
}

// Fallback for non-AJAX POST request
echo "<!DOCTYPE html><html><head><meta charset='utf-8'><title>Message Sent - Perfecplan</title><style>body{font-family:sans-serif;text-align:center;padding:50px;background:#FFFDF8;color:#4A2C2C;}.box{max-width:500px;margin:0 auto;background:#fff;padding:40px;border-radius:20px;box-shadow:0 10px 30px rgba(0,0,0,0.1);border:1px solid #FFE8EC;}a{display:inline-block;margin-top:20px;padding:12px 30px;background:#8B1A2B;color:#fff;text-decoration:none;border-radius:30px;}</style></head><body><div class='box'><h2>🎉 Thank You, " . htmlspecialchars($name) . "!</h2><p>" . $response['message'] . "</p><a href='/'>Return to Website</a></div></body></html>";
