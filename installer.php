<?php
/**
 * installer.php - PHP Web Installer for Shared Hosting
 * Purpose: Extract app.zip, configure DB, and setup environment.
 * Manual: Upload this file + app.zip to your public_html folder.
 */

// ---------------------------------------------------------
// 1. AJAX Handler for Database Testing
// ---------------------------------------------------------
if (isset($_GET['test_db'])) {
    header('Content-Type: application/json');
    $host = $_POST['db_host'] ?? '';
    $user = $_POST['db_user'] ?? '';
    $pass = $_POST['db_pass'] ?? '';
    $name = $_POST['db_name'] ?? '';

    if (empty($host) || empty($user) || empty($name)) {
        echo json_encode(['status' => 'error', 'message' => 'Please fill in Host, User, and Name.']);
        exit;
    }

    try {
        $mysqli = @new mysqli($host, $user, $pass, $name);
        if ($mysqli->connect_error) {
            echo json_encode(['status' => 'error', 'message' => 'Connection failed: ' . $mysqli->connect_error]);
        } else {
            echo json_encode(['status' => 'success', 'message' => 'Connection successful!']);
            $mysqli->close();
        }
    } catch (Exception $e) {
        echo json_encode(['status' => 'error', 'message' => 'Error: ' . $e->getMessage()]);
    }
    exit;
}

// ---------------------------------------------------------
// 2. Main Installation Logic
// ---------------------------------------------------------
$message = $error = '';
$installed = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['install'])) {
    $zipFile = 'app.zip';
    $extractPath = './';
    
    // Inputs
    $config = [
        'database.default.hostname' => $_POST['db_host'],
        'database.default.database' => $_POST['db_name'],
        'database.default.username' => $_POST['db_user'],
        'database.default.password' => $_POST['db_pass'],
        'app.baseURL'               => rtrim($_POST['api_url'], '/') . '/'
    ];

    if (!file_exists($zipFile)) {
        $error = "Error: $zipFile not found in current directory.";
    } else {
        $zip = new ZipArchive;
        if ($zip->open($zipFile) === TRUE) {
            // Extract all files
            $zip->extractTo($extractPath);
            $zip->close();

            // Configure .env
            $envPath = $extractPath . 'api/.env'; // Assuming 'api' folder is at root of extraction
            if (file_exists($envPath)) {
                $envContent = file_get_contents($envPath);
                
                foreach ($config as $key => $value) {
                    $pattern = "/^" . preg_quote($key, '/') . "=.*$/m";
                    if (preg_match($pattern, $envContent)) {
                        $envContent = preg_replace($pattern, "$key=$value", $envContent);
                    } else {
                        $envContent .= "\n$key=$value";
                    }
                }
                
                file_put_contents($envPath, $envContent);
                $message = "Installation successful! .env has been configured.";
                $installed = true;
                
                // Cleanup
                @unlink($zipFile);
            } else {
                $error = "Warning: Extracted successfully, but api/.env was not found to update config.";
                $installed = true; // Still marked as installed as extraction happened
            }
        } else {
            $error = "Error: Could not open $zipFile. Please check permissions or ZipArchive extension.";
        }
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>App Installer | Shared Hosting</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>
        body { background-color: #f4f7f6; color: #333; }
        .card { border-radius: 15px; border: none; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
        .header-logo { font-weight: 800; color: #103021; }
        .btn-primary { background-color: #103021; border: none; }
        .btn-primary:hover { background-color: #0c2419; }
        #db-test-result { font-size: 0.9rem; margin-top: 10px; }
    </style>
</head>
<body>

<div class="container py-5">
    <div class="row justify-content-center">
        <div class="col-md-8">
            <div class="card p-4 p-md-5">
                <div class="text-center mb-4">
                    <h1 class="header-logo">SYSTEM INSTALLER</h1>
                    <p class="text-muted">Deploy your product listing application in minutes.</p>
                </div>

                <?php if ($message): ?>
                    <div class="alert alert-success alert-dismissible fade show">
                        <strong>✓ Success!</strong> <?php echo $message; ?>
                        <div class="mt-3">
                            <h6>Deployment Tips:</h6>
                            <ul class="small">
                                <li>Ensure <strong>CGIPassAuth On</strong> is in your <code>api/public/.htaccess</code> if login fails.</li>
                                <li>The <code>api/writable</code> folder must have 755 or 775 permissions.</li>
                                <li>Run <code>api/public/api_debug.php</code> to verify your environment.</li>
                            </ul>
                            <a href="<?php echo $_POST['app_url']; ?>" class="btn btn-primary btn-sm">Go to Application</a>
                            <p class="mt-2 text-danger small"><strong>IMPORTANT:</strong> Delete <code>installer.php</code> manually from your server for security.</p>
                        </div>
                    </div>
                <?php endif; ?>

                <?php if ($error): ?>
                    <div class="alert alert-danger">
                        <strong>✘ Error!</strong> <?php echo $error; ?>
                    </div>
                <?php endif; ?>

                <?php if (!$installed): ?>
                <form method="POST" id="install-form">
                    <div class="row g-3">
                        <h5 class="border-bottom pb-2">Database Configuration</h5>
                        <div class="col-md-6">
                            <label class="form-label">DB Host</label>
                            <input type="text" name="db_host" id="db_host" class="form-control" value="localhost" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">DB Name</label>
                            <input type="text" name="db_name" id="db_name" class="form-control" placeholder="e.g. u12345_products" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">DB User</label>
                            <input type="text" name="db_user" id="db_user" class="form-control" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">DB Password</label>
                            <input type="password" name="db_pass" id="db_pass" class="form-control">
                        </div>
                        <div class="col-12">
                            <button type="button" id="btn-test-db" class="btn btn-sm btn-outline-secondary">Test Connection</button>
                            <div id="db-test-result"></div>
                        </div>

                        <h5 class="border-bottom pb-2 mt-4">URL Configuration</h5>
                        <div class="col-md-6">
                            <label class="form-label">APP URL (Frontend)</label>
                            <input type="url" name="app_url" class="form-control" placeholder="https://example.com" required>
                        </div>
                        <div class="col-md-6">
                            <label class="form-label">API URL (Backend)</label>
                            <input type="url" name="api_url" class="form-control" placeholder="https://example.com/api" required>
                        </div>

                        <div class="col-12 mt-4">
                            <button type="submit" name="install" class="btn btn-primary w-100 py-2 font-weight-bold">EXTRACT & CONFIGURE</button>
                        </div>
                    </div>
                </form>
                <?php endif; ?>

            </div>
            
            <p class="text-center mt-3 text-muted small">&copy; 2026 Product Listing App Deployment Tool</p>
        </div>
    </div>
</div>

<script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
<script>
$(document).ready(function() {
    $('#btn-test-db').click(function() {
        const btn = $(this);
        const resultDiv = $('#db-test-result');
        
        btn.prop('disabled', true).text('Testing...');
        resultDiv.html('<span class="text-muted">Wait a moment...</span>');

        $.ajax({
            url: '?test_db=1',
            type: 'POST',
            data: {
                db_host: $('#db_host').val(),
                db_user: $('#db_user').val(),
                db_pass: $('input[name="db_pass"]').val(),
                db_name: $('#db_name').val()
            },
            success: function(response) {
                if (response.status === 'success') {
                    resultDiv.html('<span class="text-success">✓ ' + response.message + '</span>');
                } else {
                    resultDiv.html('<span class="text-danger">✘ ' + response.message + '</span>');
                }
            },
            error: function() {
                resultDiv.html('<span class="text-danger">✘ Error processing request.</span>');
            },
            complete: function() {
                btn.prop('disabled', false).text('Test Connection');
            }
        });
    });
});
</script>
</body>
</html>
