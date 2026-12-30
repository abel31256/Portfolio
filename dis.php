<?php
require "conn.php";
mysqli_select_db($connection, "portfolio");
$result = mysqli_query($connection, "SELECT * FROM messages ORDER BY id DESC");
?>
<table border="1" cellpadding="6">
    <tr><th>ID</th><th>Name</th><th>Email</th><th>Message</th></tr>
<?php while ($row = mysqli_fetch_array($result)) { ?>
    <tr>
        <td><?php echo $row['id']; ?></td>
        <td><?php echo htmlspecialchars($row['name']); ?></td>
        <td><?php echo htmlspecialchars($row['email']); ?></td>
        <td><?php echo htmlspecialchars($row['message']); ?></td>
    </tr>
<?php } ?>
</table>
