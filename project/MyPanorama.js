import {CGFobject} from '../lib/CGF.js';
import {CGFappearance} from '../lib/CGF.js';
import {MySphere} from './MySphere.js';
/**
 * MyPanorama
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - Number of slices
 * @param stacks - Number of stacks
 * @param radius - Radius of the panorama
 * @param texture - Texture of the panorama
 * 
 */
export class MyPanorama extends CGFobject {

	constructor(scene, slices, stacks, radius, texture) {
		super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.radius = radius;
        this.texture = texture;
        this.sphere = new MySphere(this.scene, 32, 32, 200, this.texture, true);
	}

    display() {
        this.texture.apply();
        this.sphere.display();
    }
}