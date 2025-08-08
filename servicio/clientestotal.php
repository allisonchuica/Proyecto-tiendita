<?php 
    include 'dbconnect.php';

    $sql = "SELECT COUNT(idcliente) as total
            FROM clientes";
    $rs = $cn->prepare($sql);
    $rs->execute();
    $rows = $rs->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($rows);
?>