<?php 
    include 'dbconnect.php';//Se incluye la conexión

    $iddirector = $_POST["iddirector"];
    
    $sql = "DELETE FROM directores
    WHERE iddirector = $iddirector";
    
            
    $rs = $cn->prepare($sql);
    $rs->execute();

    echo $rs ->rowCount();//devuelve la cant de registros afectados
?>