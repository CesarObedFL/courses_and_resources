<?php

class Computers extends BaseModel {
    public $id;
    public $brand;
    public $model;
    public $stock;

    public function __construct($brand == null, $model == null, $stock == null)
    {
        $this->brand = (isset($brand)) ? $brand : 'generic';
        $this->model = (isset($model)) ? $model : 'generic';
        $this->stock = (isset($stock)) ? $stock : 0;

        parent::__construct();
    }

    public function save()
    {
        $sql = "INSERT INTO Computers(brand, model, stock) VALUES('{$this->brand}', '{$this->model}', '{$this->stock}');";

        $save = $this->db->query($sql);

        return $save;
    }
}