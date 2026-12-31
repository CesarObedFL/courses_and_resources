<?php

class ComputersController 
{

    public function create() 
    {
        
    }

    public function read()
    {
        $computers = Computers::get_all('Computers'); 
        require_once $_SERVER['DOCUMENT_ROOT'].'/courses_and_resources/examples/cruds/php/views/computers/index.php';
    }

    public function update()
    {

    }

    public function delete()
    {

    }
}