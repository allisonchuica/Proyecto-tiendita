<?php
include 'dbconnect.php'; //Se incluye la conexión

$tipoOrden = "ASC"; //Tipo de ordenamiento por defecto
if(isset($_GET["tipoOrden"]) && $_GET["tipoOrden"] != ""){
    $tipoOrden = $_GET["tipoOrden"];
}

$busqueda = ""; //Búsqueda por defecto
if(isset($_GET["busqueda"])){
    //isset($_GET["busqueda"]) indica si el parámetro busqueda fue enviado 
    $busqueda = $_GET["busqueda"]; //Se recibe el parámetro de búsqueda
}


$columna = "idproveedor"; //Columna por defecto
if(isset($_GET["columna"]) && $_GET["columna"] != ""){
    //isset($_GET["columna"]) indica si el parámetro columna fue enviado
    //$_GET["columna"] != "" indica si el parámetro columna no está vacío
    $columna = $_GET["columna"];
}


$sql = "SELECT idproveedor, nombreempresa, nombrecontacto, cargocontacto, ciudad, pais 
            FROM proveedores 
            WHERE nombreempresa LIKE '%$busqueda%'
            OR nombrecontacto LIKE '%$busqueda%'
            OR cargocontacto LIKE '%$busqueda%'
            OR ciudad LIKE '%$busqueda%'
            OR pais LIKE '%$busqueda%'
            ORDER BY $columna $tipoOrden";

$rs = $cn->prepare($sql); //Prepara la instrucción SQL

$rs->execute(); //Se ejecuta la instrucción SQL

$rows = $rs->fetchAll(PDO::FETCH_ASSOC); //Se recuperan los datos en un arreglo

echo json_encode($rows); //Devolviendo el contenido del arreglo en formato JSON
