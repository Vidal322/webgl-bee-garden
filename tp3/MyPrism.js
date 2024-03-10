import {CGFobject} from '../lib/CGF.js';
/**
 * MyPrism
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyPrism extends CGFobject {
	constructor(scene, slices, stacks) {
		super(scene);
		this.slices = slices;
		this.stacks = stacks;
		this.initBuffers();
	}

	calcVertices() {
		this.vertices = [];
		for (let k = 0; k < 2; k++)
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
		this.normals = [];

		for (let j = 0; j <= this.stacks; j++) {
			for (let i = 0; i < this.slices; i++) {
				const v1 = this.vertices.slice(3 * (i + j * this.slices), 3 * (i + j * this.slices) + 3);
				const v2 = this.vertices.slice(3 * ((i + 1) % this.slices + j * this.slices), 3 * ((i + 1) % this.slices + j * this.slices) + 3);
				const v3 = this.vertices.slice(3 * (i + (j + 1) * this.slices), 3 * (i + (j + 1) * this.slices) + 3);
				const normal = this.calculateNormalVector(v1, v2, v3);
	
				if (j === this.stacks) { // Check if it's the last slice
					// Multiply the normal by -1
					normal.forEach((component, index) => {
						normal[index] = -component;
					});
				}
				this.normals.push(...normal);
			}
		}
		for (let j = 0; j <= this.stacks; j++) {
			let curNormals = this.normals.slice(j * this.slices * 3, (j + 1) * this.slices * 3);
			let shiftedNormals = this.shiftNormals(curNormals);
			this.normals = this.normals.concat(shiftedNormals);
		}

	}

	shiftNormals(array) {

		let lastThree = array.slice(-3); 
		array.splice(-3); 
		array.unshift(...lastThree); 

		return array;
	}
	
	// Complete a classe MyPrism para que esta consiga desenhar um prisma com um número variável de "lados" e de "andares" (slices e stacks, parâmetros já incluídos no construtor da classe, ver Figura 1) como se estivesse contido (inscrito) num cilindro de raio igual a uma unidade, base coincidente com o plano XY e centrada na origem, e com comprimento também unitário, em Z. O cilindro pode ser aberto nas extremidades (sem tampas).
	initBuffers() {
		this.calcVertices();
	
		this.calcIndices();

		this.calcNormals();
		//The defined indices (and corresponding vertices)
		//will be read in groups of three to draw triangles
		this.primitiveType = this.scene.gl.TRIANGLES;

		this.initGLBuffers();
	}

	updateBuffers() {
		this.initBuffers();
		this.initNormalVizBuffers();
	}
}

