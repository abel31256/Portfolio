<?php
require "conn.php";

if (isset($_POST['reg'])) {
    $name    = trim($_POST['name']);
    $email   = trim($_POST['email']);
    $message = trim($_POST['message']);

    if ($name == "" || $message == "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        die("Please fill in all fields with a valid email.");
    }

    mysqli_select_db($connection, "portfolio");

    // the ? marks keep user input from changing the SQL (SQL injection)
    $stmt = mysqli_prepare($connection, "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)");
    mysqli_stmt_bind_param($stmt, "sss", $name, $email, $message);

    if (mysqli_stmt_execute($stmt)) {
        header("Location: index.html?sent=1#contact");
        exit;
    }
    echo "Error in inserting data: " . mysqli_error($connection);
}
if (!isset($_POST['reg'])) {
    echo "Method: " . $_SERVER['REQUEST_METHOD'] . "<br>";
    echo "Received: ";
    print_r($_POST);
}
?>
