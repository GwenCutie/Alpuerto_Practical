<?php
session_start();
if (!isset($_SESSION['user_id'])) {
    header("Location: login.php");
    exit;
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <link rel="stylesheet" href="css/style.css">
    <title>Holiday Forest</title>
</head>
<body>
    <div class="nav">
        <h2>🌲 Holiday Forest</h2>
        <a href="logout.php">Logout</a>
    </div>

    <div class="container">
        <h1>Check Holidays</h1>
        <form id="holidayForm">
            <input type="text" id="country" placeholder="Country code (e.g. US)" required>
            <input type="number" id="year" placeholder="Year (e.g. 2025)" required>
            <button type="submit">Fetch Holidays</button>
        </form>
        <div id="results"></div>
    </div>

    <script src="js/script.js"></script>
</body>
</html>
