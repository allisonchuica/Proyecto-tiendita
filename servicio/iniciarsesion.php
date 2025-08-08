<?php
    include 'dbconnect.php';
    $correotelefono = $_POST["correotelefono"];
    $clave = $_POST ["clave"];
    $sql = "SELECT * FROM clientes WHERE correo = '$correotelefono' OR telefono = '$correotelefono'";

    $rs = $cn->prepare($sql);
    $rs->execute();
    if ($rs -> rowCount ()==0){
        //echo json_encode (["error" => "Usuario no encontrado"]);
        echo -1;
    }
    else{
        $rows = $rs->fetchAll(PDO::FETCH_ASSOC);
        //$rows es un arreglo con los resultados de la consulta
        //En este caso solo se espera una fila, por lo que se tomará el primer elemento
        //$rows[0] Hace referencia a la primera y única fila
        //$rows[0]["clave"] Hace referencia al campo clave de la primera fila

        if ($rows [0]["clave"]!= $clave){
            //echo json_encode(["error" => "Clave incorrecta"]);
            echo -2;
        }
        else{
            unset($rows [0]["clave"]);//eliminando el campo clave del arreglo
            echo json_encode($rows);
        }
    }
    
?>

