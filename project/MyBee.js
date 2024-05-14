import {CGFobject} from '../lib/CGF.js';
import { MyEllipsoid } from './MyEllipsoid.js';
import { MySphere } from './MySphere.js';
import { MyCylinder } from './MyCylinder.js';
import { MyCircle } from './MyCircle.js';

export class MyBee extends CGFobject {
    constructor(scene, x,y,z, orientation, velocity, beeTexture, eyesTexture, wingTexture, antennaTexture) {
        super(scene);
        this.scene = scene;
        this.x = x;
        this.y = y;
        this.z = z;
        this.orientation = orientation;
        this.velocity = velocity;
        this.initPos = [x,y,z];
        this.initOrientation = orientation;
        this.wingAngle = Math.PI / 4;

        this.beeTexture = beeTexture;
        this.eyesTexture = eyesTexture;
        this.wingTexture = wingTexture;
        this.antennaTexture = antennaTexture;

        this.head = new MyEllipsoid(scene, 16, 24, 0.3, 0.3, 0.3, beeTexture, eyesTexture);
        this.eye = new MySphere(scene, 16, 8, 0.05, eyesTexture);
        this.abdomen = new MyEllipsoid(scene, 16, 24, 0.4, 0.3, 0.5, beeTexture, eyesTexture);
        this.torax = new MyEllipsoid(scene, 16, 24, 0.4, 0.3, 0.5, beeTexture, eyesTexture);
        this.upperLeg = new MyCylinder(scene, 16, 1, 0.1, 0.02, beeTexture);
        this.lowerLeg = new MyCylinder(scene, 16, 1, 0.2, 0.02, beeTexture);
        this.wing = new MyCircle(scene, 16, 0.75, wingTexture);
        this.upperAntenna = new MyCylinder(scene, 16, 1, 0.05, 0.01, antennaTexture);
        this.lowerAntenna = new MyCylinder(scene, 16, 1, 0.1, 0.01, antennaTexture);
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

    displayLeg(x,y,z) {
        this.scene.pushMatrix();
        this.scene.translate(x, y, z);
        this.scene.rotate(Math.PI / 4, 1, 0, 0);
        this.upperLeg.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(x, y - 0.05, z + 0.06);
        this.scene.rotate(Math.PI/2, 1, 0, 0);
        this.lowerLeg.display();
        this.scene.popMatrix();
    }

    displayLegs() {
        var x = 0.15;
        var y = -0.2;
        var z = -0.3;
        for (var j = 0; j < 2; j++) {
        
            for (var i = 0; i < 3; i++) {
                this.displayLeg(x, y, z);
                z -= 0.1;
                y -= 0.02;
            }
            y = -0.2;
            z = -0.3;
            x = -x;       
        } 
    }

    displayWing(x,y,z,  angle) {
        this.scene.pushMatrix();
        this.scene.translate(x, y, z);
        this.scene.scale(0.5, 0.5, 0.2);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        this.scene.rotate(angle, 1, 0, 0);
        this.scene.translate(0,0.5,0);
        this.wing.display();
        this.scene.popMatrix();
    }

    displayWings() {
        var x = 0.15;
        var y = 0.25;
        var z = -0.2;

        this.displayWing(x, y, z, this.wingAngle);
        this.displayWing(-x, y, z, -this.wingAngle);
        this.displayWing(x, y, z*3, this.wingAngle);
        this.displayWing(-x, y, z*3, -this.wingAngle);
    }


    displayAntenna(x,y,z) {
        this.scene.pushMatrix();
        this.scene.translate(x, y, z);
        this.scene.rotate(Math.PI / 2, 1, 0,0);
        this.lowerAntenna.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(x, y, z);
        this.scene.rotate(-Math.PI / 4, 1, 0, 0);
        this.upperAntenna.display();
        this.scene.popMatrix();
    }

    displayAntennas() {
        this.displayAntenna(0.1, 0.3, 0.2);
        this.displayAntenna(-0.1, 0.3, 0.2);
    }

    display() {
        this.scene.pushMatrix();
        this.scene.translate(this.x, this.y, this.z);
        this.scene.rotate(this.orientation, 0, 1, 0);
        this.displayHead();
        this.displayEyes();
        this.displayAbdomen();
        this.displayTorax();
        this.displayLegs();
        this.displayWings();
        this.displayAntennas();
        this.scene.popMatrix();
    }

    turn(v) {
        var currentSpeed = Math.sqrt(this.velocity[0] * this.velocity[0] + this.velocity[2] * this.velocity[2]);

        this.orientation += v;
        this.velocity[0] = currentSpeed * Math.sin(this.orientation);
        this.velocity[2] = currentSpeed * Math.cos(this.orientation);
    }

    accelerate(v) {
        var currentSpeed = Math.sqrt(this.velocity[0] * this.velocity[0] + this.velocity[2] * this.velocity[2]);
        if(v < 0 && currentSpeed + v <= 0 ) {
            this.velocity = [0,0,0]; 
            return;
        }
        console.log(currentSpeed + v);
        console.log(v);
        console.log(typeof(this.velocity));
        this.velocity[0] += v * Math.sin(this.orientation);
        this.velocity[2] += v * Math.cos(this.orientation);
    }

    reset() {
        this.x = this.initPos[0];
        this.y = this.initPos[1];
        this.z = this.initPos[2];
        this.orientation = this.initOrientation;
        this.velocity = [0,0,0];
    }
    

    update(t) {
        this.x += this.velocity[0] * t;
        this.z += this.velocity[2] * t;
        this.y = Math.sin((t / 1000) * 2 * Math.PI) * 0.05 * this.scene.scaleFactor;
        this.wingAngle = Math.sin((t / 200) * 2 * Math.PI) * 0.5 + Math.PI / 4;
    }
}
