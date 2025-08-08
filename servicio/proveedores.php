<?php 
    include 'dbconnect.php';//Se incluye la conexión

    $sql = "SELECT idproveedor, nombreempresa, nombrecontacto, cargocontacto 
            FROM proveedores";//Instrucción SQL
            
    $rs = $cn->prepare($sql);//Prepara la instrucción SQL

    $rs->execute();//Se ejecuta la instrucción SQL

    $rows = $rs->fetchAll(PDO::FETCH_ASSOC);//Se recuperan los datos en un arreglo
    //representado por la variable $rows
    
    //echo $rows[1]["nombreempresa"];

    echo json_encode($rows);//Devolviendo el contenido del arreglo en formato JSON
?>