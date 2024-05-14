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
        this.sphere = new MySphere(scene, slices, stacks, radius);
	}

    display() {
        this.sphere.display();
    }
}