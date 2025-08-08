<?php
include 'dbconnect.php'; //Se incluye la conexión

$busqueda = $_GET["busqueda"]; //Se recibe el parámetro de búsqueda

$sql = "SELECT nombres, apellidos, cargo, foto
            FROM empleados
            WHERE nombres LIKE '%$busqueda%'
            OR apellidos LIKE '%$busqueda%'
            OR cargo LIKE '%$busqueda%'";

$rs = $cn->prepare($sql); //Prepara la instrucción SQL

$rs->execute(); //Se ejecuta la instrucción SQL

$rows = $rs->fetchAll(PDO::FETCH_ASSOC);

echo json_encode($rows); //Devolviendo el contenido del arreglo en formato JSON
