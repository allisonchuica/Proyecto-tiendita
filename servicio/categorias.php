<?php 
    include 'dbconnect.php';
    $sql = "SELECT categorias.idcategoria, categorias.nombre, COUNT(idproducto) as total,
        categorias.descripcion
        FROM productos
        INNER JOIN categorias
        ON productos.idcategoria = categorias.idcategoria
        GROUP BY idcategoria
        ORDER BY categorias.nombre";
    $rs = $cn->prepare($sql);
    $rs->execute();
    $rows = $rs->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($rows);
?>