import { CGFobject, CGFappearance } from '../lib/CGF.js';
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
		this.cylinder = new MyCylinder(scene, slices, stacks, height, radius);
        this.initTextures();
	}

    initTextures() {
        this.stemTexture = new CGFappearance(this.scene);
        this.stemTexture.setAmbient(0.8, 0.8, 0.8, 1);
        this.stemTexture.setDiffuse(0.9, 0.9, 0.9, 1);
        this.stemTexture.setSpecular(0.1, 0.1, 0.1, 1);
        this.stemTexture.setShininess(10.0);

        this.stemTexture.loadTexture('images/stem.jpg');
        this.stemTexture.setTextureWrap('REPEAT', 'REPEAT');
    }


    display() {
        this.scene.pushMatrix();
        this.stemTexture.apply();
		this.scene.rotate(-Math.PI/2, 1, 0, 0);
		this.cylinder.display();
        var clean = new CGFappearance(this.scene);
        clean.apply();
        this.scene.popMatrix();
    }
}