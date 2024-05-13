import {CGFobject} from '../lib/CGF.js';
import {CGFappearance} from '../lib/CGF.js';

/**
 * MyPetal
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyPetal extends CGFobject {
	constructor(scene) {
		super(scene);
		this.initBuffers();
		this.initMaterials(1, 0.5, 0.5);
	}
	
	initBuffers() {
		this.vertices = [
			0, 0, 0,	//0
			1, 0, 0,	//1
			0.5, 1, 0,	//2
            0.5, -1, 0, //3
		];

		//Counter-clockwise reference of vertices
		this.indices = [
			0, 1, 2,
            0, 3, 1
		];

		//The defined indices (and corresponding vertices)
		//will be read in groups of three to draw triangles
		this.primitiveType = this.scene.gl.TRIANGLES;

		this.initGLBuffers();
	}

	initMaterials(r, g, b) {
		this.petalMaterial = new CGFappearance(this.scene);
		this.petalMaterial.setAmbient(r, g, b, 1.0);
		this.petalMaterial.setDiffuse(r, g, b, 1.0);
		this.petalMaterial.setSpecular(r, g, b, 1.0);
		this.petalMaterial.setShininess(10.0);
	}
}