import {CGFobject} from '../lib/CGF.js';
/**
 * MyUnitCube
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyUnitCube extends CGFobject {
	constructor(scene) {
		super(scene);
		this.initBuffers();
	}
	
	initBuffers() {
		this.vertices = [
            //4 vertices on the back (negative z)
			-0.5, -0.5, -0.5,	//0
            0.5, -0.5, -0.5,	//1
            0.5, 0.5, -0.5,     //2
            -0.5, 0.5, -0.5,	//3
            
            //4 vertices on the front (positive z)
            -0.5, -0.5, 0.5,	//4
            0.5, -0.5, 0.5,	    //5
            0.5, 0.5, 0.5,	    //6
            -0.5, 0.5, 0.5	    //7
		];

		//Counter-clockwise reference of vertices
		this.indices = [
            // Back z face
			0, 1, 2,
			0, 2, 3,

            // Bottom y face
            0, 5, 1,
            0, 4, 5,

            // Back x face
            0, 3, 4,
            3, 7, 4,
            
            // Front z face
            4, 5, 6,
            4, 6, 7,

            // Front x face
            1, 2, 6,
            1, 6, 5,

            // Top y face
            2, 3, 6,
            3, 7, 6
            
		];

		//The defined indices (and corresponding vertices)
		//will be read in groups of three to draw triangles
		this.primitiveType = this.scene.gl.TRIANGLES;

		this.initGLBuffers();
	}
}

