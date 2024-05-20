import { CGFobject } from '../lib/CGF.js';
import { MyCylinder } from './MyCylinder.js';
import { MyParallelepiped } from './MyParallelepiped.js';
import { MyPollen } from './MyPollen.js';

/**
 * MyHive
 * @constructor
 * @param scene - Reference to MyScene object
 * @param x - x coordinate of the hive
 * @param y - y coordinate of the hive
 * @param z - z coordinate of the hive
 * @param slices - Number of slices
 * @param stacks - Number of stacks
 * @param height - Height of the hive
 * @param radius - Radius of the hive
 * @param texture - Texture of the hive
 * @param entranceTexture - Texture of the entrance
 * @param pollenTexture - Texture of the pollen
 */

export class MyHive extends CGFobject {

    constructor(scene, x, y, z, slices, stacks, height, radius, texture, entranceTexture, pollenTexture) {
        super(scene);
        this.scene = scene;
        this.x = x;
        this.y = y;
        this.z = z;
        this.slices = slices;
        this.stacks = stacks;
        this.radius = radius;
        this.height = height;
        this.entranceWidth = radius;
        this.entranceHeight = height / 10;
        this.texture = texture;
        this.pollenTexture = pollenTexture;

        this.nPollen = 0;

        this.cylinder = new MyCylinder(scene, slices, stacks, height, radius, texture);
        this.top = new MyCylinder(scene, slices, stacks, height/8, 6/5 * radius, texture);
        this.entrance = new MyParallelepiped(scene, this.entranceWidth, this.entranceHeight, height / 10, entranceTexture);
        this.pollen = new MyPollen(scene, 0, 0, 0, 10, 10, 0.5, 1.5, 1, pollenTexture);
    }

    addPollen() {
        this.nPollen++;
    }

    displayPollens() {
        // put them in circle around the top of the hive
        for (let i = 0; i < this.nPollen; i++) {
            this.scene.pushMatrix();
            this.scene.translate(Math.cos(i * 2 * Math.PI / this.nPollen) * this.radius,this.height / 2  ,Math.sin(i * 2 * Math.PI / this.nPollen) * this.radius);
            this.pollen.display();
            this.scene.popMatrix();
        }
    }

    display() {
        this.scene.pushMatrix();

        this.scene.translate(this.x, this.y, this.z);
        // Display the cylinder representing the hive body
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 1, 0, 0);
        this.cylinder.display();
        this.scene.popMatrix();
        
        // Display the cylinder representing the top of the hive
        this.scene.pushMatrix();    
        this.scene.translate(0, this.height/2, 0);
        this.scene.rotate(Math.PI/2, 1, 0, 0);
        this.top.display();
        this.scene.popMatrix();
    
        // Display the parallelepiped representing the entrance
        this.scene.pushMatrix();
        this.scene.translate(0, -this.height / 2 + this.entranceHeight * 2, 9/10 * this.radius); // Position the entrance at the bottom of the cylinder        
        this.entrance.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.displayPollens();
        this.scene.popMatrix();

        this.scene.popMatrix();
    }
}
