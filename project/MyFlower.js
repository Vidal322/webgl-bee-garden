import { CGFobject, CGFappearance } from "../lib/CGF.js";
import { MyStem } from "./MyStem.js";
import { MyReceptacle } from "./MyReceptacle.js";
import { MyPetal } from "./MyPetal.js";

/**
 * MyFlower
 * @constructor
 * @param scene - Reference to MyScene object
 */

export class MyFlower extends CGFobject {

    constructor(scene) {
        super(scene);

        this.flowerRadius = (Math.random() * 4 + 3) / 2;

        this.nPetals = Math.floor(Math.random() * 5) + 3;
        this.petalColor = [1.0, 0.0, 0.0];
        this.petalMaterial = new CGFappearance(this.scene);
        this.petalMaterial.setAmbient(this.petalColor[0], this.petalColor[1], this.petalColor[2], 1);
        this.petalMaterial.setDiffuse(this.petalColor[0], this.petalColor[1], this.petalColor[2], 1);
        this.petalMaterial.setSpecular(this.petalColor[0], this.petalColor[1], this.petalColor[2], 1);
        this.petalMaterial.setShininess(10.0);
        this.petalMaterial.loadTexture('images/petal.jpg');
        this.petalMaterial.setTextureWrap('REPEAT', 'REPEAT');

        this.receptacleRadius = Math.random() * 0.5 + 0.5;
        this.receptacleColor = [1.0, 1.0, 0.0];
        this.receptacleMaterial = new CGFappearance(this.scene);
        this.receptacleMaterial.setAmbient(this.receptacleColor[0], this.receptacleColor[1], this.receptacleColor[2], 1);
        this.receptacleMaterial.setDiffuse(this.receptacleColor[0], this.receptacleColor[1], this.receptacleColor[2], 1);
        this.receptacleMaterial.setSpecular(this.receptacleColor[0], this.receptacleColor[1], this.receptacleColor[2], 1);
        this.receptacleMaterial.setShininess(10.0);
        this.receptacleMaterial.loadTexture('images/receptacle.jpg');
        this.receptacleMaterial.setTextureWrap('REPEAT', 'REPEAT');
        
        this.stemRadius = 0.1;
        this.stemHeight = Math.random() * 2 + 5;
        this.stemColor = [0.8, 0.8, 0.8];
        this.stemMaterial = new CGFappearance(this.scene);
        this.stemMaterial.setAmbient(this.stemColor[0], this.stemColor[1], this.stemColor[2], 1);
        this.stemMaterial.setDiffuse(this.stemColor[0], this.stemColor[1], this.stemColor[2], 1);
        this.stemMaterial.setSpecular(this.stemColor[0], this.stemColor[1], this.stemColor[2], 1);
        this.stemMaterial.setShininess(10.0);
        this.stemMaterial.loadTexture('images/stem.jpg');
        this.stemMaterial.setTextureWrap('REPEAT', 'REPEAT');

        this.stem = new MyStem(scene, 64, 32, this.stemHeight, this.stemRadius);
        this.receptacle = new MyReceptacle(scene, 64, 32, this.receptacleRadius);
        this.petal = new MyPetal(scene, 2, Math.random() * 0.5 + 0.5);
    }

    display() {
        this.stemMaterial.apply();
        this.scene.pushMatrix();
        this.stem.display();
        this.scene.popMatrix();

        this.receptacleMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, this.stemHeight, 0);
        this.receptacle.display();
        this.scene.popMatrix();

        this.petalMaterial.apply();
        for (let i = 1; i <= this.nPetals; i++) {
            let angle = 2 * Math.PI / this.nPetals * i;
            this.scene.pushMatrix();
            this.scene.translate(Math.sin(angle) * this.receptacleRadius, -Math.cos(angle) * this.receptacleRadius + this.stemHeight, 0);
            this.scene.rotate(angle, 0, 0, 1);
            this.petal.display();
            this.scene.popMatrix();
        }
    }
}