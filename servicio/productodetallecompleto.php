<?php
    include 'dbconnect.php';
    $idproducto = $_GET["idproducto"];
    $sql = "SELECT idproducto, productos.nombre as nombre, precio, preciorebajado, 
        imagengrande, detalle, unidadesenexistencia, productos.descripcion as descripcion,
        categorias.nombre as categoria, proveedores.nombreempresa as proveedor,
        proveedores.telefono as atencioncliente, proveedores.pais AS pais
        FROM productos
        INNER JOIN categorias
        ON productos.idcategoria = categorias.idcategoria
        INNER JOIN proveedores
        ON productos.idproveedor = proveedores.idproveedor
        WHERE idproducto = $idproducto";
    $rs = $cn->prepare($sql);
    $rs->execute();
    $rows = $rs->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($rows);
?>