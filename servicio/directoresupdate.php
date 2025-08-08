<?php 
    include 'dbconnect.php';//Se incluye la conexión

    $iddirector = $_POST["iddirector"];
    $nombres = $_POST["nombres"];
    $peliculas = $_POST["peliculas"];
    
    $sql = "UPDATE directores
    SET nombres = '$nombres', peliculas = '$peliculas'
    WHERE iddirector= $iddirector";
    
            
    $rs = $cn->prepare($sql);
    $rs->execute();

    echo $rs ->rowCount();//devuelve la cant de registros afectados
?>