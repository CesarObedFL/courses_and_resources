<?php

class ComputersController 
{

    public function create()
    {
        header('Content-Type: application/json');

        $data = json_decode(file_get_contents('php://input'), true);

        if (!$data || empty($data['brand']) || empty($data['model']) || !isset($data['stock'])) {
            http_response_code(422);
            echo json_encode(['error' => 'Invalid data']);
            return;
        }

        $computer = new Computers(data['brand'], $data['model'], $data['stock']);
        $computer->save();
        http_response_code(201);
        echo json_encode($computer);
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