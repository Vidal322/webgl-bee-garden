// MyRockSet.js
import { MyRock } from './MyRock.js';

/**
 * MyRockSet
 * @constructor
 * @param scene - Reference to MyScene object
 * @param numRows - Number of rows
 * @param maxRadius - Maximum radius of the rocks
 * @param texture - Texture of the rocks
 */ 
export class MyRockSet {
    constructor(scene, numRows, maxRadius, texture) {
        this.scene = scene;
        this.numRows = numRows;
        this.maxRadius = maxRadius;
        this.texture = texture;
        this.rocks = [];
        this.translations = [];
        this.initRocks();
        console.log(this.texture);
    }

    initRocks() {
        let rowStartX = -this.maxRadius;
        let rowStartZ = -this.maxRadius;
        let rowY = 0;
        let rowLength = 1;
        for (let i = 0; i < this.numRows; i++) {

            let radius = this.maxRadius - 0.2 * this.maxRadius * Math.random();
            let rock = new MyRock(this.scene, 20, 20, radius, this.texture);
            this.initRow(rock, radius, rowLength, rowStartX, rowY, rowStartZ);

            rowStartX -= radius;
            rowStartZ -= radius;
            rowY -= 1.5 * radius;
            rowLength ++;
        }
    }

    
    initRow(rock, radius, length, startX, y, startZ) {
        let x = startX;
        let z = startZ;
        for (let j = 0; j < length; j++) {
            for (let i = 0; i < length; i++) {
                this.rocks.push(rock);
                this.translations.push([x, y, z]);
                x += 2 * radius;
            }
            x = startX;
            z += 2 * radius;
        }
    }

    display() {
        for (let i = 0; i < this.rocks.length; i++) {
            this.scene.pushMatrix();
            this.scene.translate(this.translations[i][0], this.translations[i][1], this.translations[i][2]);
            this.rocks[i].display();
            this.scene.popMatrix();
        }
    }
}
