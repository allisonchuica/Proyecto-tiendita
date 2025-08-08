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


    $sqltotal = "SELECT COUNT(idcliente) as total
            FROM clientes";
            
    $rstotal = $cn->prepare($sqltotal);
    $rstotal ->execute();
    $rowstotal = $rstotal->fetch(PDO::FETCH_ASSOC)["total"];

    $response = [
        "total" => $rowstotal,
        "data" => $rows
    ];

    echo json_encode($response);
?>