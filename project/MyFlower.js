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
        // Radius of the flower, randomly generated between 1.5 and 3.5
        this.flowerRadius = (Math.random() * 4 + 3) / 2;

        // Number of petals, randomly generated between 3 and 7
        this.nPetals = Math.floor(Math.random() * 5) + 3;
        // Angle of the petals, randomly generated between 0.5 and 1
        this.petalAngle = Math.random() * 0.5 + 0.5;
        // Color of the petals, set to a light pink
        this.petalColor = [1.0, 0.75, 0.8];
        // Array to store petal images
        this.petalImages = ['images/petal.jpg', 'images/petal1.jpg', 'images/petal2.jpg'];
        // Material of the petals
        this.petalMaterial = new CGFappearance(this.scene);
        this.petalMaterial.setAmbient(this.petalColor[0], this.petalColor[1], this.petalColor[2], 1);
        this.petalMaterial.setDiffuse(this.petalColor[0], this.petalColor[1], this.petalColor[2], 1);
        this.petalMaterial.setSpecular(this.petalColor[0], this.petalColor[1], this.petalColor[2], 1);
        this.petalMaterial.setShininess(10.0);
        // Randomly select a petal image
        this.petalMaterial.loadTexture(this.petalImages[Math.floor(Math.random() * 3)]);
        this.petalMaterial.setTextureWrap('REPEAT', 'REPEAT');
        // Petal object
        this.petal = new MyPetal(scene, this.petalAngle);

        // Radius of the receptacle, randomly generated between 0.5 and 1
        this.receptacleRadius = Math.random() * 0.5 + 0.5;
        this.flowerHeight = 0;

        // Color of the receptacle, set to yellow
        this.receptacleColor = [1.0, 1.0, 0.0];
        // Array to store receptacle images
        this.receptacleImages = ['images/receptacle.jpg', 'images/receptacle1.jpg', 'images/receptacle2.jpg'];
        // Material of the receptacle
        this.receptacleMaterial = new CGFappearance(this.scene);
        this.receptacleMaterial.setAmbient(this.receptacleColor[0], this.receptacleColor[1], this.receptacleColor[2], 1);
        this.receptacleMaterial.setDiffuse(this.receptacleColor[0], this.receptacleColor[1], this.receptacleColor[2], 1);
        this.receptacleMaterial.setSpecular(this.receptacleColor[0], this.receptacleColor[1], this.receptacleColor[2], 1);
        this.receptacleMaterial.setShininess(10.0);
        // Randomly select a receptacle image
        this.receptacleMaterial.loadTexture(this.receptacleImages[Math.floor(Math.random() * 3)]);
        this.receptacleMaterial.setTextureWrap('REPEAT', 'REPEAT');
        // Receptacle object
        this.receptacle = new MyReceptacle(scene, 64, 32, this.receptacleRadius);
        
        // Number of stems, randomly generated between 1 and 3
        this.nStems = Math.floor(Math.random() * 3) + 1;
        // Array to storem stem objects
        this.stems = [];
        // Color of the stems, set to green
        this.stemColor = [0.0, 1.0, 0.0];
        // Array to store stem images
        this.stemImages = ['images/stem.jpg', 'images/stem1.jpg', 'images/stem2.jpg'];
        // Material of the stems
        this.stemMaterial = new CGFappearance(this.scene);
        this.stemMaterial.setAmbient(this.stemColor[0], this.stemColor[1], this.stemColor[2], 1);
        this.stemMaterial.setDiffuse(this.stemColor[0], this.stemColor[1], this.stemColor[2], 1);
        this.stemMaterial.setSpecular(this.stemColor[0], this.stemColor[1], this.stemColor[2], 1);
        this.stemMaterial.setShininess(10.0);
        // Randomly select a stem image
        this.stemMaterial.loadTexture(this.stemImages[Math.floor(Math.random() * 3)]);
        this.stemMaterial.setTextureWrap('REPEAT', 'REPEAT');
        // Stem objects with random height and radius
        for (let i = 0; i < this.nStems; i++) {
            // Height of the stem, randomly generated between 2 and 4
            const stemHeight = Math.random() * 2 + 2;
            this.flowerHeight += stemHeight;
            // Radius of the stem, randomly generated between 0.05 and 0.15
            const stemRadius = Math.random() * 0.1 + 0.05;
            let stem = new MyStem(this.scene, 64, 32, stemHeight, stemRadius);
            this.stems.push(stem);
        }
    }

    display() {

        // Total height of the stems
        let totalHeight = 0;

        // Radius of the petal, which depends on the flower radius and receptacle radius
        let petalRadiusScale = (this.flowerRadius - this.receptacleRadius) / 2;


        this.stemMaterial.apply();
        
        // Display the stems and respective leaves (stem + petal) between them
        // The leaves are displayed between the stems, alternating the side from left to right
        for (let i = 0; i < this.nStems; i++) {
            this.scene.pushMatrix();
            this.scene.translate(0, totalHeight, 0);
            this.stems[i].display();
            if (i > 0) {
                this.scene.rotate((i % 2 ? -1 : 1) * Math.PI / 4, 0, 0, 1);
                const leafStem = new MyStem(this.scene, 64, 32, 1, 0.05);
                leafStem.display();
                const leafPetal = new MyPetal(this.scene, this.petalAngle);
                this.petalMaterial.apply();
                this.scene.translate(0, 1, 0);
                this.scene.rotate(Math.PI, 0, 0, 1);
                this.scene.scale(petalRadiusScale, petalRadiusScale, petalRadiusScale);
                leafPetal.display();
                this.stemMaterial.apply();
            }
            totalHeight += this.stems[i].height;
            this.scene.popMatrix();
        }
        
        // Display the receptacle at the top of the stems
        this.receptacleMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, totalHeight, 0);
        this.receptacle.display();
        this.scene.popMatrix();

        // Display the petals around the receptacle, rotating them until they complete a circle
        this.petalMaterial.apply();
        for (let i = 1; i <= this.nPetals; i++) {
            let angle = 2 * Math.PI / this.nPetals * i;
            this.scene.pushMatrix();
            this.scene.translate(Math.sin(angle) * (this.receptacleRadius - 0.2), -Math.cos(angle) * (this.receptacleRadius - 0.2) + totalHeight, 0);
            this.scene.rotate(angle, 0, 0, 1);
            this.scene.rotate(-Math.PI / 8, 1, 0, 0);
            this.scene.scale(petalRadiusScale, petalRadiusScale, petalRadiusScale);
            this.petal.display();
            this.scene.popMatrix();
        }
    }
}