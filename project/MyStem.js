import { CGFobject } from '../lib/CGF.js';
import { MyCylinder } from './MyCylinder.js';

/**
 * MyStem
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - Number of slices
 * @param stacks - Number of stacks
 * @param height - Height of the stem
 * @param radius - Radius of the stem
 */
export class MyStem extends CGFobject {
 
    // Draw a cylinder with a base and a top
    constructor(scene, slices, stacks, height, radius) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.height = height;
		this.cylinder = new MyCylinder(scene, slices, stacks, height, radius);
	}

    display() {
        this.scene.pushMatrix();
		this.scene.rotate(-Math.PI/2, 1, 0, 0);
        this.scene.translate(0, 0, this.height / 2);
		this.cylinder.display();
        this.scene.popMatrix();
    }
}