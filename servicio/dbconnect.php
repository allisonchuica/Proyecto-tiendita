<?php 
    header("Access-Control-Allow-Origin: *");
    //Asi se indica que se puede acceder al servicio desde cualquier dominio (*)

    $cn = new PDO('mysql:host=localhost;dbname=empresa','root','');
    //Se especifica la cadena de conexión a la base de datos
?>