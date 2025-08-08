<?php
    include 'dbconnect.php';
    $idcategoria = $_GET["idcategoria"];// De la expresion $_GET["idcategoria"]
    //idcategoria es el nombre del parámetro URL que se envía desde el cliente
    $sql = "SELECT idproducto, nombre, precio, preciorebajado, imagenchica FROM productos 
            WHERE idcategoria = $idcategoria
            ORDER BY nombre";
    $rs = $cn->prepare($sql);
    $rs->execute();
    $rows = $rs->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($rows);
?>