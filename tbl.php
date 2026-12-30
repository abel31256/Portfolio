<?php
// run once, after db.php
require "conn.php";
mysqli_select_db($connection, "portfolio");
$tbl = "CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(190) NOT NULL,
    message TEXT NOT NULL
)";
if (mysqli_query($connection, $tbl)) {
    echo "Table created successfully";
} else {
    echo "Error in creating a table: " . mysqli_error($connection);
}
?>
