<?php
include 'dbconnect.php'; //Se incluye la conexión

$busqueda = $_GET["busqueda"]; //Se recibe el parámetro de búsqueda

/*
    $sql = "SELECT idproveedor, nombreempresa, nombrecontacto, cargocontacto 
            FROM proveedores 
            WHERE nombreempresa LIKE '%$busqueda%'";//Instrucción SQL
    */

$sql = "SELECT idproveedor, nombreempresa, nombrecontacto, cargocontacto, ciudad, pais 
            FROM proveedores 
            WHERE nombreempresa LIKE '%$busqueda%'
            OR nombrecontacto LIKE '%$busqueda%'
            OR cargocontacto LIKE '%$busqueda%'
            OR ciudad LIKE '%$busqueda%'
            OR pais LIKE '%$busqueda%'";

/*
    $sql = "SELECT idproveedor, nombreempresa, nombrecontacto, cargocontacto 
            FROM proveedores 
            WHERE nombreempresa LIKE '%$busqueda%'
            OR nombrecontacto LIKE '%$busqueda%'
            OR cargocontacto LIKE '%$busqueda%' LIMIT 0,5";//Instrucción SQL
    */
//Operadores lógicos: OR, AND, NOT
//Opradores de comparación básicos: =, <>, >, <, >=, <=, LIKE

$rs = $cn->prepare($sql); //Prepara la instrucción SQL

$rs->execute(); //Se ejecuta la instrucción SQL

$rows = $rs->fetchAll(PDO::FETCH_ASSOC); //Se recuperan los datos en un arreglo
//representado por la variable $rows

//echo $rows[1]["nombreempresa"];

echo json_encode($rows); //Devolviendo el contenido del arreglo en formato JSON
