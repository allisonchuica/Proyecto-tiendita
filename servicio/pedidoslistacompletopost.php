<?php
include 'dbconnect.php'; // Se incluye la conexión
// a la base de datos al vincular este archivo
$pagina = 0;
if (isset($_POST["pagina"]) && $_POST ["pagina"] !=""){
    $pagina= $_POST["pagina"];
}

$filasPagina = 3;
if (isset($_POST["filaspagina"]) && $_POST ["filaspagina"] !=""){
    $filaspagina= $_POST["filaspagina"];
}

$inicioPagina = $pagina * $filasPagina;


$sql = "SELECT pedidos.idpedido, CONCAT(empleados.nombres, ' ', empleados.apellidos) AS vendedor, fechapedido,
        clientes.nombres as nombreCliente, SUM(precio * cantidad) as totalpedido
        FROM pedidos
        INNER JOIN empleados ON pedidos.idempleado = empleados.idempleado
        INNER JOIN clientes ON pedidos.idcliente = clientes.idcliente
        INNER JOIN pedidosdetalles ON pedidos.idpedido = pedidosdetalles.idpedido
        GROUP BY pedidos.idpedido
        ORDER BY pedidos.idpedido LIMIT $inicioPagina , $filasPagina";

$rs = $cn->prepare($sql);
$rs->execute(); 
$rows = $rs->fetchAll(PDO::FETCH_ASSOC); // Se recuperan los datos en un arreglo

$sqltotal = "SELECT COUNT(idpedido) as total
FROM pedidos";
$rstotal = $cn->prepare($sqltotal);
    $rstotal ->execute();
    $rowstotal = $rstotal->fetch(PDO::FETCH_ASSOC)["total"];


foreach ($rows as &$row){
    $sqlDetalle = "SELECT  productos.idproducto, nombre as producto, 
    pedidosdetalles.precio, cantidad, pedidosdetalles.precio * cantidad as subtotal 
        FROM pedidosdetalles
        INNER JOIN productos ON pedidosdetalles.idproducto = productos.idproducto
        WHERE idpedido = ". $row ["idpedido"];
        $rsDetalle = $cn ->prepare($sqlDetalle);
        $rsDetalle ->execute();
        $rowsDetalle = $rsDetalle ->fetchAll(PDO::FETCH_ASSOC);
        $row["detalle"]= $rowsDetalle;
    }


    $response = [
        "total" => $rowstotal,
        "data" => $rows
    ];

    echo json_encode($response);
?>
