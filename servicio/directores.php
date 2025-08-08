<?php 
    include 'dbconnect.php';//Se incluye la conexión

    $sql = "SELECT *
            FROM directores";//Instrucción SQL
            
    $rs = $cn->prepare($sql);
    $rs->execute();
    $rows = $rs->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($rows);
?>