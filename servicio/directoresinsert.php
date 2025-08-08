<?php 
    include 'dbconnect.php';//Se incluye la conexión

    $nombres = $_POST["nombres"];
    $peliculas = $_POST["peliculas"];

    $sql = "INSERT INTO directores (nombres, peliculas)
    VALUES ('$nombres','$peliculas')";
            
    $rs = $cn->prepare($sql);
    $rs->execute();

    echo $cn ->lastInsertId();//devuelve el autonomerico generado
?>