<?php
$host = "localhost";
$un = "root";
$pw = "";
$connection = mysqli_connect($host, $un, $pw);
if (!$connection) {
    die("Connection failed: " . mysqli_connect_error());
}
?>
