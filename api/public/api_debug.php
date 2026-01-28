<?php
/**
 * api_debug.php - Production Diagnostic Tool
 * Place this file in your api/public directory to troubleshoot endpoints.
 */

error_reporting(E_ALL);
ini_set('display_errors', 1);

echo "<html><head><title>API Diagnostic Tool</title>";
echo "<style>body{font-family:sans-serif;line-height:1.6;padding:20px;background:#f4f7f6;} .section{background:#white;padding:15px;margin-bottom:20px;border-radius:8px;box-shadow:0 2px 5px rgba(0,0,0,0.1);} .ok{color:green;font-weight:bold;} .fail{color:red;font-weight:bold;} h2{border-bottom:2px solid #ddd;padding-bottom:10px;}</style>";
echo "</head><body>";

echo "<h1>API Production Diagnostic</h1>";

// 1. PHP Version
echo "<div class='section'><h2>1. Server Environment</h2>";
$php_version = phpversion();
echo "PHP Version: $php_version ";
if (version_compare($php_version, '8.1.0', '>=')) {
    echo "<span class='ok'>[OK] (8.1+ required for CI4)</span>";
} else {
    echo "<span class='fail'>[FAILED] (Requires PHP 8.1 or higher)</span>";
}
echo "<br>Server Software: " . $_SERVER['SERVER_SOFTWARE'];
echo "</div>";

// 2. Required Extensions
echo "<div class='section'><h2>2. PHP Extensions</h2>";
$required_exts = ['intl', 'mbstring', 'curl', 'mysqli', 'openssl', 'json', 'xml'];
foreach ($required_exts as $ext) {
    if (extension_loaded($ext)) {
        echo "$ext: <span class='ok'>Loaded</span><br>";
    } else {
        echo "$ext: <span class='fail'>NOT LOADED</span><br>";
    }
}
echo "</div>";

// 3. File Permissions
echo "<div class='section'><h2>3. File System Checks</h2>";
$paths = [
    '../writable' => 'CI4 Writable Directory',
    '../.env' => 'Environment File'
];

foreach ($paths as $path => $desc) {
    $abs_path = realpath($path);
    if ($abs_path) {
        $is_writable = is_writable($abs_path) ? "<span class='ok'>Writable</span>" : "<span class='fail'>Not Writable</span>";
        $is_readable = is_readable($abs_path) ? "<span class='ok'>Readable</span>" : "<span class='fail'>Not Readable</span>";
        echo "$desc ($path): $is_readable / $is_writable<br>";
    } else {
        echo "$desc ($path): <span class='fail'>PATH NOT FOUND</span><br>";
    }
}
echo "</div>";

// 4. Database Test
echo "<div class='section'><h2>4. Database Connectivity</h2>";
if (file_exists('../.env')) {
    $env = parse_ini_file('../.env');
    $host = $env['database.default.hostname'] ?? '';
    $user = $env['database.default.username'] ?? '';
    $pass = $env['database.default.password'] ?? '';
    $name = $env['database.default.database'] ?? '';

    if ($host) {
        echo "Attempting to connect to $host as $user...<br>";
        try {
            $mysqli = @new mysqli($host, $user, $pass, $name);
            if ($mysqli->connect_error) {
                echo "DB Connection Error: <span class='fail'>" . $mysqli->connect_error . "</span>";
            } else {
                echo "DB Connection: <span class='ok'>SUCCESSFUL</span>";
                $mysqli->close();
            }
        } catch (Exception $e) {
            echo "DB Exception: <span class='fail'>" . $e->getMessage() . "</span>";
        }
    } else {
        echo "Database credentials not found in .env (Check if they are grouped correctly)";
    }
} else {
    echo "<span class='fail'>Cannot test DB: .env file missing in api folder.</span>";
}
echo "</div>";

// 5. Routing & 404 Diagnostic
echo "<div class='section'><h2>5. Routing & 404 Diagnostic</h2>";
echo "SCRIPT_NAME: " . $_SERVER['SCRIPT_NAME'] . "<br>";
echo "REQUEST_URI: " . $_SERVER['REQUEST_URI'] . "<br>";
echo "QUERY_STRING: " . $_SERVER['QUERY_STRING'] . "<br>";
echo "HTTP_HOST: " . $_SERVER['HTTP_HOST'] . "<br>";

if (file_exists('../.env')) {
    $env = parse_ini_file('../.env');
    echo "app.baseURL (from .env): <span class='ok'>" . ($env['app.baseURL'] ?? 'NOT SET') . "</span><br>";
}

// Check mod_rewrite
if (function_exists('apache_get_modules')) {
    $modules = apache_get_modules();
    $mod_rewrite = in_array('mod_rewrite', $modules) ? "<span class='ok'>Enabled</span>" : "<span class='fail'>NOT FOUND</span>";
    echo "Apache mod_rewrite: $mod_rewrite<br>";
}

// Check if index.php exists in same dir
if (file_exists('index.php')) {
    echo "index.php: <span class='ok'>Present in this directory</span><br>";
} else {
    echo "index.php: <span class='fail'>MISSING in this directory</span><br>";
}

// Check for Authorization Header
if (isset($_SERVER['HTTP_AUTHORIZATION'])) {
    echo "Authorization Header: <span class='ok'>PRESENT</span><br>";
} elseif (function_exists('getallheaders')) {
    $headers = getallheaders();
    if (isset($headers['Authorization'])) {
        echo "Authorization Header (from getallheaders): <span class='ok'>PRESENT</span><br>";
    } else {
        echo "Authorization Header: <span class='fail'>MISSING</span><br>";
    }
} else {
    echo "Authorization Header: <span class='fail'>MISSING</span><br>";
}

echo "<h3>Try these URLs to Narrow Down the 404:</h3>";
$base = (isset($_SERVER['HTTPS']) ? "https" : "http") . "://$_SERVER[HTTP_HOST]";
$current_path = dirname($_SERVER['SCRIPT_NAME']);
echo "<ul>";
echo "<li><a href='$base/api/products' target='_blank'>$base/api/products</a> (<strong>NEW:</strong> Correct Production Link)</li>";
echo "<li><a href='$base$current_path/index.php/products' target='_blank'>$base$current_path/index.php/products</a> (Test with index.php)</li>";
echo "<li><a href='$base$current_path/index.php?/products' target='_blank'>$base$current_path/index.php?/products</a> (Test with index.php + query string)</li>";
echo "</ul>";

echo "</div>";

echo "<p style='color:red;'><strong>SECURITY WARNING:</strong> Delete this file once debugging is complete!</p>";
echo "</body></html>";
