import { CGFobject } from "../lib/CGF.js";
import { MyStem } from "./MyStem.js";
import { MyReceptacle } from "./MyReceptacle.js";
import { MyPetal } from "./MyPetal.js";

/**
 * MyFlower
 * @constructor
 * @param scene - Reference to MyScene object
 */

export class MyFlower extends CGFobject {

    constructor(scene, flowerRadius, petalsColor, stemHeight, stemRadius) {
        super(scene);
        this.nPetals = Math.floor(Math.random() * 5) + 3;
        this.receptacleRadius = Math.random() * 0.5 + 0.5;
        this.stemHeight = stemHeight;
        this.stem = new MyStem(scene, 64, 32, 3, stemRadius, stemHeight);
        this.receptacle = new MyReceptacle(scene, 64, 32, this.receptacleRadius);
        this.petal = new MyPetal(scene, 2, Math.random() * 0.5 + 0.5, petalsColor);
    }

    display() {
        this.scene.pushMatrix();
        this.stem.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, this.stemHeight, 0);
        this.receptacle.display();
        this.scene.popMatrix();

        for (let i = 1; i <= this.nPetals; i++) {
            this.scene.pushMatrix();
            this.scene.translate(0, 3, 0);
            this.scene.rotate(2 * Math.PI / this.nPetals * i, 0, 0, 1);
            this.petal.display();
            this.scene.popMatrix();
        }
    }
}