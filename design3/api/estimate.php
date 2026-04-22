<?php
/**
 * Perfecplan — Event Cost Estimator API
 * Proxies user input to Google Gemini API for detailed event cost analysis.
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Only accept POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed. Use POST.']);
    exit;
}

// Load config
require_once __DIR__ . '/config.php';

// Check API key
if (GEMINI_API_KEY === 'YOUR_API_KEY_HERE' || empty(GEMINI_API_KEY)) {
    http_response_code(500);
    echo json_encode([
        'error' => 'API key not configured.',
        'message' => 'Please update config.php with your Gemini API key from https://ai.google.dev'
    ]);
    exit;
}

// Read and validate input
$rawInput = file_get_contents('php://input');
$input = json_decode($rawInput, true);

if (!$input) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON input.']);
    exit;
}

// Load pricing data for context
$pricingData = file_get_contents(__DIR__ . '/pricing.json');

// Build the prompt
$eventType = htmlspecialchars($input['eventType'] ?? 'Party');
$location = htmlspecialchars($input['location'] ?? 'Delhi NCR');
$guests = intval($input['guests'] ?? 100);
$venueType = htmlspecialchars($input['venueType'] ?? 'Banquet Hall');
$foodType = htmlspecialchars($input['foodType'] ?? 'Veg');
$alcohol = ($input['alcohol'] ?? false) ? 'Yes' : 'No';
$decorLevel = htmlspecialchars($input['decorLevel'] ?? 'standard');
$dj = ($input['dj'] ?? false) ? 'Yes' : 'No';
$photography = ($input['photography'] ?? false) ? 'Yes' : 'No';
$duration = intval($input['duration'] ?? 1);
$ruleBasedTotal = intval($input['ruleBasedTotal'] ?? 0);

$prompt = <<<EOT
You are Perfecplan's expert event cost advisor for Delhi NCR, India. You provide detailed, practical, and friendly cost breakdowns for events.

A customer wants to plan the following event:
- Event Type: {$eventType}
- Location: {$location}
- Number of Guests: {$guests}
- Venue Type: {$venueType}
- Food Type: {$foodType}
- Alcohol: {$alcohol}
- Decor Level: {$decorLevel}
- DJ/Entertainment: {$dj}
- Photography/Videography: {$photography}
- Duration: {$duration} day(s)

Our internal pricing reference (in INR):
{$pricingData}

Our rule-based calculator estimated a total of ₹{$ruleBasedTotal}.

Please provide:
1. A refined, realistic cost breakdown by category (Venue, Catering, Decor, Entertainment, Photography, Alcohol, Miscellaneous)
2. A refined total estimate range (minimum to maximum)
3. 2-3 practical money-saving tips specific to their event type and location
4. Any seasonal considerations for Delhi NCR

Format your response as clean JSON with this structure:
{
    "breakdown": [
        {"category": "Venue", "min": 80000, "max": 120000, "note": "brief note"},
        ...
    ],
    "totalMin": 200000,
    "totalMax": 350000,
    "tips": ["tip 1", "tip 2", "tip 3"],
    "seasonalNote": "brief seasonal advice"
}

Only respond with the JSON, no extra text.
EOT;

// Call Gemini API
$apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/' . GEMINI_MODEL . ':generateContent?key=' . GEMINI_API_KEY;

$requestBody = json_encode([
    'contents' => [
        [
            'parts' => [
                ['text' => $prompt]
            ]
        ]
    ],
    'generationConfig' => [
        'temperature' => 0.7,
        'maxOutputTokens' => GEMINI_MAX_TOKENS,
        'responseMimeType' => 'application/json'
    ]
]);

$ch = curl_init();
curl_setopt_array($ch, [
    CURLOPT_URL => $apiUrl,
    CURLOPT_POST => true,
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_POSTFIELDS => $requestBody,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 30,
    CURLOPT_SSL_VERIFYPEER => true
]);

$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
$curlError = curl_error($ch);
curl_close($ch);

// Handle errors
if ($curlError) {
    http_response_code(502);
    echo json_encode(['error' => 'Failed to reach AI service. Please try again.']);
    exit;
}

if ($httpCode !== 200) {
    http_response_code(502);
    echo json_encode(['error' => 'AI service returned an error. Please try again later.']);
    exit;
}

// Parse Gemini response
$geminiResponse = json_decode($response, true);

if (!$geminiResponse || !isset($geminiResponse['candidates'][0]['content']['parts'][0]['text'])) {
    http_response_code(502);
    echo json_encode(['error' => 'Could not parse AI response.']);
    exit;
}

$aiText = $geminiResponse['candidates'][0]['content']['parts'][0]['text'];

// Try to parse the AI text as JSON
$aiData = json_decode($aiText, true);

if ($aiData) {
    // Successfully parsed JSON
    echo json_encode([
        'success' => true,
        'data' => $aiData
    ]);
} else {
    // Return raw text if JSON parsing fails
    echo json_encode([
        'success' => true,
        'data' => null,
        'rawText' => $aiText
    ]);
}
