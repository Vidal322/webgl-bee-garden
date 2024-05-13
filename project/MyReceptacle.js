import {CGFobject} from '../lib/CGF.js';
import {CGFappearance} from '../lib/CGF.js';
import { MySphere } from './MySphere.js';
/**
 * MyReceptacle
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyReceptacle extends CGFobject {
    
	constructor(scene, slices, stacks, radius) {
		super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.radius = radius;
        this.sphere = new MySphere(scene, slices, stacks, radius);
		this.initBuffers();
        this.initMaterials(1.0, 1.0, 0.0);
	}
        
    initMaterials(r, g, b) {
        this.material = new CGFappearance(this.scene);
        this.material.setAmbient(r, g, b, 1);
        this.material.setDiffuse(r, g, b, 1);
        this.material.setSpecular(r, g, b, 1);
        this.material.setShininess(10.0);
    }

    display() {
        this.material.apply();
        this.sphere.display();
        super.display();
    }
}