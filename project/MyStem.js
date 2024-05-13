import {CGFobject} from '../lib/CGF.js';
import {CGFappearance} from '../lib/CGF.js';

/**
 * MyStem
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - Number of slices
 * @param stacks - Number of stacks
 */
export class MyStem extends CGFobject {
 
    // Draw a cylinder with a base and a top
    constructor(scene, slices, stacks) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.initBuffers();
		this.initMaterials(0.0, 1.0, 0.0);
    }

    calcVertices() {
		this.vertices = [];
		for (let j = 0; j <= this.stacks; j++) {
			for (let i = 0; i < this.slices; i++) {
				const angle = (2 * Math.PI * i) / this.slices;
				this.vertices.push(Math.cos(angle), Math.sin(angle), j / this.stacks);
			}	
		}
	}

    calcIndices() {
		this.indices = [];
		for (let j = 0; j <= this.stacks + 1; j++) {
			for (let i = 0; i < this.slices; i++) {
				const first = (i + j * this.slices) % (this.slices * (this.stacks + 1));
				const second = ((i + 1) % this.slices + j * this.slices) % (this.slices * (this.stacks + 1));
				const third = (i + (j + 1) * this.slices) % (this.slices * (this.stacks + 1));
				const fourth = ((i + 1) % this.slices + (j + 1) * this.slices) % (this.slices * (this.stacks + 1));
				this.indices.push(first, third, second);
				this.indices.push(second, third, fourth);
			}
		}
	}

    calculateNormalVector(vertex1, vertex2, vertex3) {
		const vector1 = [
			vertex2[0] - vertex1[0],
			vertex2[1] - vertex1[1],
			vertex2[2] - vertex1[2]
		];
		const vector2 = [
			vertex3[0] - vertex1[0],
			vertex3[1] - vertex1[1],
			vertex3[2] - vertex1[2]
		];
		const normalVector = [
			vector1[1] * vector2[2] - vector1[2] * vector2[1],
			vector1[2] * vector2[0] - vector1[0] * vector2[2],
			vector1[0] * vector2[1] - vector1[1] * vector2[0]
		];
		const magnitude = Math.sqrt(
			normalVector[0] * normalVector[0] +
			normalVector[1] * normalVector[1] +
			normalVector[2] * normalVector[2]
		);
		const normalizedNormal = [
			normalVector[0] / magnitude,
			normalVector[1] / magnitude,
			normalVector[2] / magnitude
		];
		return normalizedNormal;
	}

	calcNormals() {
		// calc normals directly outwards from the point 0,0,0.5
		this.normals = [];
		for (let j = 0; j <= this.stacks; j++) {
			for (let i = 0; i < this.slices; i++) {
				const angle = (2 * Math.PI * i) / this.slices;
				this.normals.push(Math.cos(angle), Math.sin(angle), 0);
			}
		}
	}
	
	shiftNormals(array) {

		let lastThree = array.slice(-3); 
		array.splice(-3); 
		array.unshift(...lastThree); 

		return array;
	}

    initBuffers() {
        this.calcVertices();
	
		this.calcIndices();

		this.calcNormals();
		//The defined indices (and corresponding vertices)
		//will be read in groups of three to draw triangles
		this.primitiveType = this.scene.gl.TRIANGLES;

		this.initGLBuffers();
    }

    initMaterials(r, g, b) {
        this.material = new CGFappearance(this.scene);
        this.material.setAmbient(r, g, b, 1.0);
		this.material.setDiffuse(r, g, b, 1.0);
		this.material.setSpecular(r, g, b, 1.0);
        this.material.setShininess(10.0);
    }

    setFillMode() {
        this.primitiveType=this.scene.gl.TRIANGLES;
    }

    setLineMode() {
        this.primitiveType=this.scene.gl.LINES;
    }

    display() {
        this.material.apply();
        this.scene.pushMatrix();
        super.display();
        this.scene.popMatrix();
    }
}