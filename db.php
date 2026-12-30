<?php
// run once
require "conn.php";
$db = "CREATE DATABASE IF NOT EXISTS portfolio";
if (mysqli_query($connection, $db)) {
    echo "Database created successfully";
} else {
    echo "Error in creating a database: " . mysqli_error($connection);
}
?>
