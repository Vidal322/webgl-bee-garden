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
		for (let j = 0; j < 2; j++) {
			for (let i = 0; i < this.slices; i++) {
				this.vertices.push(Math.cos(2 * Math.PI * i / this.slices), Math.sin(2 * Math.PI * i / this.slices), 0);
				this.vertices.push(Math.cos(2 * Math.PI * i / this.slices), Math.sin(2 * Math.PI * i / this.slices), 1 * this.stacks);

			}

		}
		console.log(this.vertices);
	}

	calcIndices()  {
		this.indices = [];
		for (let i = 0; i < 2 * this.slices; i += 2) {
			this.indices.push(i, (i + 2) % (2 * this.slices), i + 1);	
			this.indices.push(i + 1, (i + 2) % (2 * this.slices), (i + 3) % (2 * this.slices));
		}
	}

	calculateNormalVector(vertex1, vertex2, vertex3) {
		// Calculate two vectors lying on the plane
		const vector1 = [vertex2[0] - vertex1[0], vertex2[1] - vertex1[1], vertex2[2] - vertex1[2]];
		const vector2 = [vertex3[0] - vertex1[0], vertex3[1] - vertex1[1], vertex3[2] - vertex1[2]];
	
		// Calculate the cross product of the two vectors
		const normalVector = [
			vector1[1] * vector2[2] - vector1[2] * vector2[1],
			vector1[2] * vector2[0] - vector1[0] * vector2[2],
			vector1[0] * vector2[1] - vector1[1] * vector2[0]
		];
	
		// Normalize the normal vector
		const magnitude = Math.sqrt(normalVector[0] * normalVector[0] + normalVector[1] * normalVector[1] + normalVector[2] * normalVector[2]);
		const normalizedNormal = [
			-1 * normalVector[0] / magnitude,
			-1 * normalVector[1] / magnitude,
			-1 * normalVector[2] / magnitude
		];
	
		return normalizedNormal;
	}
	

	calcNormals() {
		this.normals = [];
		for (let i = 0; i < 2 * this.slices; i+=2) {
			let vertex1 = this.vertices.slice(i * 3, i * 3 + 3);
			let vertex2 = this.vertices.slice((i + 1) * 3, (i + 1) * 3 + 3);
			let vertex3 = this.vertices.slice((i + 2) * 3 , (i + 2) * 3 + 3);

			let normal = this.calculateNormalVector(vertex1, vertex2, vertex3);
			this.normals.push(normal[0], normal[1], normal[2]);
			this.normals.push(normal[0], normal[1], normal[2]);
		}
		
		let last = this.normals.slice(this.normals.length - 3, this.normals.length);
		this.normals.push(last[0], last[1], last[2]);
		this.normals.push(last[0], last[1], last[2]);


		for (let i = 0; i < 2 * this.slices; i += 2) {
			let vertex1_ = this.vertices.slice((i * 3), i * 3 + 3);
			let vertex2_ = this.vertices.slice((i + 1) * 3, (i + 1) * 3 + 3);
			let vertex3_ = this.vertices.slice((i + 2) * 3 , (i + 2) * 3 + 3);

			let normal_ = this.calculateNormalVector(vertex1_, vertex2_, vertex3_);
			this.normals.push(normal_[0], normal_[1], normal_[2]);
			this.normals.push(normal_[0], normal_[1], normal_[2]);
		}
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

