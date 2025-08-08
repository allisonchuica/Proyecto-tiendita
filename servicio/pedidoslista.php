<?php
include 'dbconnect.php'; // Se incluye la conexión
// a la base de datos al vincular este archivo

$sql = "SELECT pedidos.idpedido, CONCAT(empleados.nombres, ' ', empleados.apellidos) AS vendedor, fechapedido,
        clientes.nombres as nombreCliente, SUM(precio * cantidad) as totalpedido
        FROM pedidos
        INNER JOIN empleados ON pedidos.idempleado = empleados.idempleado
        INNER JOIN clientes ON pedidos.idcliente = clientes.idcliente
        INNER JOIN pedidosdetalles ON pedidos.idpedido = pedidosdetalles.idpedido
        GROUP BY pedidos.idpedido
        ORDER BY pedidos.idpedido";

$rs = $cn->prepare($sql);
$rs->execute(); 

$rows = $rs->fetchAll(PDO::FETCH_ASSOC); // Se recuperan los datos en un arreglo

$sqltotal = "SELECT COUNT(idpedido) as total
FROM pedidos";
$rstotal = $cn->prepare($sqltotal);
    $rstotal ->execute();
    $rowstotal = $rstotal->fetch(PDO::FETCH_ASSOC)["total"];

    $response = [
        "total" => $rowstotal,
        "data" => $rows
    ];

    echo json_encode($response);
?>
