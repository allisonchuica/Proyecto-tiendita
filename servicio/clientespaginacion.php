<?php 
    include 'dbconnect.php';
    $pagina = $_GET["pagina"];
    $filasPagina = $_GET["filaspagina"];
    
    $inicioPagina = $pagina * $filasPagina;

    $sql = "SELECT idcliente, empresa, nombres, ciudad, pais 
            FROM clientes LIMIT $inicioPagina , $filasPagina";
    $rs = $cn->prepare($sql);
    $rs->execute();
    $rows = $rs->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($rows);
?>