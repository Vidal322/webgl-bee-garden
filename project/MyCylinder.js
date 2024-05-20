import {CGFobject} from '../lib/CGF.js';
/**
 * MyCylinder
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - Number of slices
 * @param stacks - Number of stacks
 * @param height - Height of the cylinder
 * @param radius - Radius of the cylinder
 * @param texture - Texture of the cylinder, default is null
 */
export class MyCylinder extends CGFobject {
	constructor(scene, slices, stacks, height, radius, texture = null) {
		super(scene);
		this.slices = slices;
		this.stacks = stacks;
		this.height = height;
		this.radius = radius;
		this.texture = texture;
		this.initBuffers();
	}

	initBuffers() {

		this.vertices = [];
		this.indices = [];
		this.normals = [];
		this.texCoords = [];

		var phi = 0;
		var theta = 0;
		var phiInc = Math.PI / this.stacks;
		var thetaInc = 2 * Math.PI / this.slices;
		var s = 0;
		var t = 0;
		var sInc = 1 / this.slices;
		var tInc = 1 / this.stacks;
		var ind = 0;

		// Generate vertices, normals and texCoords
		for (var i = 0; i <= this.stacks; i++) {
			for (var j = 0; j <= this.slices; j++) {
				var x = this.radius * Math.cos(theta);
				var baseHeight = 0;

				var z = baseHeight * i / this.stacks;
				var y = this.radius * Math.sin(theta);
				var z = this.height * i / this.stacks;

				var normalX = Math.cos(theta);
				var normalY = Math.sin(theta);
				var normalZ = 0;

				this.vertices.push(x, y, z);
				this.normals.push(normalX, normalY, normalZ);
				this.texCoords.push(s, t);

				// Update texture coordinates
				s += sInc;
				if (j < this.slices) {
					theta += thetaInc;
				}
			}
			s = 0;
			t += tInc;
		}

		// Generate indices
		for (var i = 0; i < this.stacks; i++) {
			for (var j = 0; j < this.slices; j++) {
				this.indices.push(ind, ind + 1, ind + this.slices + 1, );
				this.indices.push(ind + this.slices + 1, ind + 1, ind + this.slices + 2);
				ind++;
			}
			ind++;
		}

		this.primitiveType = this.scene.gl.TRIANGLES;
		this.initGLBuffers();
	

	}
	
	updateBuffers() {
		this.initBuffers();
		this.initNormalVizBuffers();
	}

	display() {
		if (this.texture != null) {
			this.texture.apply();
		}
        super.display();
	}
}

