import { Injectable, NotFoundException } from '@nestjs/common';
import { Car, CreateCar } from 'src/core/models/car.entity';

@Injectable()
export class CarsService {
    private cars: Car[] =[
        {
        id:1,
        name:"toyota",
        model: 2025,
        description: "Model X"   
    },
    {
        id:2,
        name:"honda",   
        model: 2024,
        description: "Model Y"
    },
    {
        id:3,
        name:"ford",
        model: 2023,
        description: "Model Z"
    }
    ];


    getAllCars(): Car[] {
        return this.cars;
    }

    getCarById(id: number): Car{
        const car = this.cars.find(c=> c.id === id);
        if(!car) throw new NotFoundException(`Car with id ${id} not found`);
        return car;
    }

    createCar(car:  CreateCar): Car{
        //Obtener el id del ultimo auto 
        // Primero crear una arreglo de puros ids y 
        const ids = this.cars.map(c=> c.id);
        const nextId = Math.max(...ids) +1;
        const newCar: Car = {
            id: nextId,
            ...car
        };
        this.cars.push(newCar);
        return newCar;
    }
    deleteCar(id: number): void {
    const index = this.cars.findIndex(c => c.id === id);

    if (index === -1) {
        throw new NotFoundException(`Car with id ${id} not found`);
    }

    this.cars.splice(index, 1);
}
updateCar(id: number, updatedCar: CreateCar): Car {
    const index = this.cars.findIndex(c => c.id === id);

    if (index === -1) {
        throw new NotFoundException(`Car with id ${id} not found`);
    }

    const car: Car = {
        id,
        ...updatedCar
    };

    this.cars[index] = car;

    return car;
}
}