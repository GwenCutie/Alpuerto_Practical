<?php
if (isset($_GET['country']) && isset($_GET['year'])) {
    $country = $_GET['country'];
    $year = $_GET['year'];
    $api_key = "f49bbd6c7bbd45f3880483d05c37dd67";
    $url = "https://holidays.abstractapi.com/v1/?api_key=f49bbd6c7bbd45f3880483d05c37dd67&country=US&year=2025&month=12&day=25";

    $response = file_get_contents($url);
    echo $response;
}
?>
