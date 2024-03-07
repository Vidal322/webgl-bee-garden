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
            // negative z face
			-0.5, -0.5, -0.5,	//0   <-
            0.5, -0.5, -0.5,	//1   <-
            0.5, 0.5, -0.5,     //2
            -0.5, 0.5, -0.5,	//3
            
            // positive z face
            -0.5, -0.5, 0.5,	//4   <-
            0.5, -0.5, 0.5,	    //5   <-
            0.5, 0.5, 0.5,	    //6
            -0.5, 0.5, 0.5,     //7

            // positive y face
            0.5, 0.5, 0.5,     //8
            -0.5, 0.5, 0.5,    //9
            0.5, 0.5, -0.5,    //10
            -0.5, 0.5, -0.5,   //11

            // negative y face
            0.5, -0.5, 0.5,    //12
            -0.5, -0.5, 0.5,   //13
            0.5, -0.5, -0.5,   //14
            -0.5, -0.5, -0.5,  //15

            // positive x face
            0.5, 0.5, 0.5,     //16
            0.5, -0.5, 0.5,    //17
            0.5, 0.5, -0.5,    //18
            0.5, -0.5, -0.5,   //19

            // negative x face
            -0.5, 0.5, 0.5,    //20
            -0.5, -0.5, 0.5,   //21
            -0.5, 0.5, -0.5,   //22
            -0.5, -0.5, -0.5   //23

		];

		//Counter-clockwise reference of vertices
		this.indices = [
            // Negative z face
			0, 2, 1,
			0, 3, 2,

            // Positive z face
            4, 5, 6,
            4, 6, 7,

            // Negative y face
            0, 1, 5,
            0, 5, 4,

            // Positive y face
            2, 3, 6,
            3, 7, 6,

            // Positive x face
            0, 4, 3,
            3, 4, 7,

            // Negative x face
            1, 2, 6,
            1, 6, 5
            
		];

        this.normals = [
            
            // Negative z face
            0, 0, -1,
            0, 0, -1,
            0, 0, -1,
            0, 0, -1,
            // Positive z face
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            // Positive y face
            0, 1, 0,
            0, 1, 0,
            0, 1, 0,
            0, 1, 0,
            // Negative y face
            0, -1, 0,
            0, -1, 0,
            0, -1, 0,
            0, -1, 0,
            // Positive x face
            1, 0, 0,
            1, 0, 0,
            1, 0, 0,
            1, 0, 0,
            // Negative x face
            -1, 0, 0,
            -1, 0, 0,
            -1, 0, 0,
            -1, 0, 0
        ];
            


		//The defined indices (and corresponding vertices)
		//will be read in groups of three to draw triangles
		this.primitiveType = this.scene.gl.TRIANGLES;

		this.initGLBuffers();
	}
}

