import {CGFobject} from '../lib/CGF.js';
import { MyEllipsoid } from './MyEllipsoid.js';
import { MySphere } from './MySphere.js';

export class MyBee extends CGFobject {
    constructor(scene, beeTexture, eyesTexture) {
        super(scene);
        this.scene = scene;
        this.beeTexture = beeTexture;
        this.eyesTexture = eyesTexture;
        this.head = new MyEllipsoid(scene, 16, 24, 0.3, 0.3, 0.3, beeTexture, eyesTexture);
        this.eye = new MySphere(scene, 16, 8, 0.05, eyesTexture);
        this.abdomen = new MyEllipsoid(scene, 16, 24, 0.4, 0.3, 0.5, beeTexture, eyesTexture);
        this.torax = new MyEllipsoid(scene, 16, 24, 0.4, 0.3, 0.5, beeTexture, eyesTexture);
        this.wings = [new Wing(), new Wing()];
        this.antennas = new Antenna();
        this.legs = [new Leg(), new Leg(), new Leg(), new Leg(), new Leg(), new Leg()];
    }

    displayHead() {
        this.head.display();
    }
    displayEyes() {
        this.scene.pushMatrix();
        this.scene.translate(-0.1, 0.1, 0.25);
        this.eye
        this.eye.display();
        this.scene.translate(0.2, 0, 0);
        this.eye.display();
        this.scene.popMatrix();
    }
    displayAbdomen() {
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -0.5);
        this.abdomen.display();
        this.scene.popMatrix();
    }

    displayTorax() {
        this.scene.pushMatrix();
        this.scene.translate(0, -0.25, -1.25);
        this.scene.rotate(-Math.PI / 4, 1, 0, 0);
        this.torax.display();
        this.scene.popMatrix();
    }

    displayLeg() {

    }
    
    displayLegs() {

    }
    display() {
        this.displayHead();
        this.displayEyes();
        this.displayAbdomen();
        this.displayTorax();
        //this.displayLegs();
        //this.displayWings();
        //this.displayAntennas();
    }
}


class Eyes {
    // Add properties and methods for the eyes
}

class Abdomen {
    // Add properties and methods for the abdomen
}

class Wing {
    // Add properties and methods for the wings
}

class Antenna {
    // Add properties and methods for the antennas
}

class Leg {
    // Add properties and methods for the legs
}