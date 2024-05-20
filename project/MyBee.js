import {CGFobject} from '../lib/CGF.js';
import { MyEllipsoid } from './MyEllipsoid.js';
import { MySphere } from './MySphere.js';
import { MyCylinder } from './MyCylinder.js';
import { MyCircle } from './MyCircle.js';
import { MyPollen } from './MyPollen.js';

/**
 * MyBee
 * @constructor
 * @param scene - Reference to MyScene object
 * @param x - Initial x position
 * @param y - Initial y position
 * @param z - Initial z position
 * @param orientation - Initial orientation on the y axis
 * @param velocity - Initial velocity vector
 * @param beeTexture - Texture for the bee's body
 * @param eyesTexture - Texture for the bee's eyes
 * @param wingTexture - Texture for the bee's wings
 * @param antennaTexture - Texture for the bee's antennas
 * @param pollenTexture - Texture for the pollen 
 */
export class MyBee extends CGFobject {
    constructor(scene, x,y,z, orientation, velocity, beeTexture, eyesTexture, wingTexture, antennaTexture, pollenTexture) {
        super(scene);
        this.scene = scene;
        this.x = x;
        this.y = y;
        this.z = z;
        console.log(y);
        this.orientation = orientation;
        this.velocity = velocity;
        this.initPos = [x,y,z];
        this.initOrientation = orientation;
        this.wingAngle = Math.PI / 4;

        this.hasPollen = false;
        this.flying = true;
        this.pollenId = 0;
        this.isReturning = false;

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
        this.pollen = new MyPollen(scene, 16, 8, 0.1, 1.5, 1, pollenTexture);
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
        this.scene.translate(x, y+0.06, z+0.012);
        this.scene.rotate(-Math.PI / 4, 1, 0, 0);
        this.upperAntenna.display();
        this.scene.popMatrix();
    }

    displayAntennas() {
        this.displayAntenna(0.1, 0.3, 0.1);
        this.displayAntenna(-0.1, 0.3, 0.1);
    }

    displayPollen() {
        var x = 0;
        var y = -0.4;
        var z = -0.4;
        this.scene.pushMatrix();
        this.scene.translate(x, y - this.pollen.radius, z);
        this.pollen.display();
        this.scene.popMatrix();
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
        if (this.hasPollen) {
            this.displayPollen();
        }
        this.scene.popMatrix();
    }

    turn(v) {
        if (!this.flying) return;
        var currentSpeed = Math.sqrt(this.velocity[0] * this.velocity[0] + this.velocity[2] * this.velocity[2]);

        this.orientation += v;
        this.velocity[0] = currentSpeed * Math.sin(this.orientation);
        this.velocity[2] = currentSpeed * Math.cos(this.orientation);
    }

    accelerate(v) {
        if (!this.flying) return;

        var currentSpeed = Math.sqrt(this.velocity[0] * this.velocity[0] + this.velocity[2] * this.velocity[2]);
        if(v < 0 && currentSpeed + v <= 0 ) {
            this.velocity = [0,0,0]; 
            return;
        }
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

    lower(v) {
        if (!this.flying) return;
        if (this.hasPollen) return;

        if (this.y + v <= 0) this.velocity[1] = 0;
        else this.velocity[1] += v;
    }
    
    raise(v) {
        if (!this.flying) {
            this.pollen = this.scene.pollens[this.pollenId];
            this.x = this.pollen.x + this.pollen.radius;
            this.y = this.pollen.y + this.pollen.radius + 0.3;
            this.z = this.pollen.z + this.pollen.radius;
            this.pollen.x = 0;
            this.pollen.y = 0;
            this.pollen.z = 0;
            this.hasPollen = true;
            this.flying = true;
            this.scene.pollens.splice(this.pollenId, 1);
            
            return;
        }

        if (this.y + v >= this.initPos[1]) this.velocity[1] = 0;
        else this.velocity[1] += v;
    }
    
    checkCollision(pollen) {
        const distance = Math.sqrt(
            Math.pow(this.x - pollen.x, 2) +
            Math.pow(this.y - pollen.y, 2) +
            Math.pow(this.z - pollen.z, 2)
        );

        const margin = pollen.radius + 0.1;

        if (distance < margin) {
            this.velocity = [0, 0, 0];
            this.flying = false;
            return true;
        }
        return false;
    }

    return() {

        this.isReturning = true;


        // Aim for the hive and return the pollen
        var dx = this.scene.hive.x - this.x;
        var dy = this.scene.hive.y - this.y;
        var dz = this.scene.hive.z - this.z;
    
        // Calculate the distance to the hive
        var distance = Math.sqrt(dx * dx + dy * dy + dz * dz);
    
        // Normalize the direction vector
        var direction = [dx / distance, dy / distance, dz / distance];

        this.orientation = Math.atan2(direction[0], direction[2]);
    
        // Set the velocity to move towards the hive very slowly
        this.velocity = [
            direction[0] * 0.0000000000001,
            direction[1] * 0.0000000000001,
            direction[2] * 0.0000000000001
        ];
        // Check if the bee is close enough to the hive
        
    }
    

    update(t) {
        //update position based on velocity
        this.x += this.velocity[0] * t;
        this.y += this.velocity[1] * t;
        this.z += this.velocity[2] * t;
        // keep bee above ground
        if (this.y < 0) {
            this.y = 0;
            this.velocity[1] = 0;
            }
        // keep bee below ceiling
        if (this.y > 10) {
            this.y = 10;
            this.velocity[1] = 0;
        }
        
        if (this.flying) {
            //oscilate bee
            this.y += Math.sin((t / 1000) * 2 * Math.PI) * 0.05 * this.scene.scaleFactor;
            // oscilate wings
            this.wingAngle = Math.sin((t / 200) * 2 * Math.PI) * 0.5 + Math.PI / 4;
        }

        // check position of pollen
        if (!this.hasPollen) {
            for (var i = 0; i < this.scene.pollens.length; i++) {
                this.pollenId = i;
                if (this.checkCollision(this.scene.pollens[i]))
                    break;
            }
        }   
        
        if (this.isReturning) {
            var dx = this.scene.hive.x - this.x;
            var dy = this.scene.hive.y - this.y;
            var dz = this.scene.hive.z - this.z;
            var distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

            if (distance < this.scene.hive.radius + this.scene.hive.height/3) {

                this.hasPollen = false;
                this.scene.hive.addPollen();
                this.isReturning = false;
            }
        }


    }

}
