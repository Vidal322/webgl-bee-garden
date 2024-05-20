import {CGFobject} from '../lib/CGF.js';
import { MySphere } from './MySphere.js';
/**
 * MyReceptacle 
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - Number of slices
 * @param stacks - Number of stacks
 * @param radius - Radius of the receptacle
 */
export class MyReceptacle extends CGFobject {
    
	constructor(scene, slices, stacks, radius) {
		super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.sphere = new MySphere(scene, slices, stacks, radius);
	}

    display() {
        this.sphere.display();
    }
}