import {CGFobject} from '../lib/CGF.js';
import {CGFappearance} from '../lib/CGF.js';
/**
 * MySphere
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MySphere extends CGFobject {

	constructor(scene, slices, stacks, radius, texture, inverted = false) {
		super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.radius = radius;
        this.texture = texture;
        this.inverted = inverted;
		this.initBuffers();
        this.initNormalVizBuffers();

	}
	
    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];
        var phi = 0;
        var theta = 0;
        var phiInc = Math.PI / this.stacks / 2;
        var thetaInc = 2 * Math.PI / this.slices;
        var s = 0;
        var t = 0;
        var sInc = 1 / this.slices;
        var tInc = 1 / this.stacks / 2;
        var ind = 0;
    
        //vertices, normals and texCoords
        for (var i = 0; i <= 2 * this.stacks; i++) {
            for (var j = 0; j <= this.slices; j++) {
                var x = this.radius * Math.sin(phi) * Math.cos(theta);
                var y = this.radius * Math.cos(phi);
                var z = this.radius * Math.sin(phi) * Math.sin(theta);
    
                var normalX = Math.sin(phi) * Math.cos(theta);
                var normalY = Math.cos(phi);
                var normalZ = Math.sin(phi) * Math.sin(theta);
    
                // Normalize the normal vector
                var length = Math.sqrt(normalX * normalX + normalY * normalY + normalZ * normalZ);
                if (this.inverted) length *= -1;
                normalX /= length;
                normalY /= length;
                normalZ /= length;
    
                this.vertices.push(x, y, z);
                this.normals.push(normalX, normalY, normalZ);
                this.texCoords.push(s, t);
    
                // Update texture coordinates
                s -= sInc;
                if (j < this.slices) { // Only update s until the last slice
                    theta += thetaInc;
                }
            }
            // Update texture coordinates for the next stack
            t += tInc;
            s = 0;
            phi += phiInc;
        }
        //indices
        for (var i = 0; i < 2 * this.stacks; i++) {
            for (var j = 0; j < this.slices; j++) {
                if (this.inverted) {
                    this.indices.push(ind + 1, ind + this.slices + 1, ind + this.slices + 2);
                    this.indices.push(ind + 1, ind, ind + this.slices + 1);
                }
                else {
                    this.indices.push(ind + this.slices + 1, ind + 1, ind + this.slices + 2);
                    this.indices.push(ind, ind + 1, ind + this.slices + 1);
                }
                ind++;
            }
            ind++;
        }
    
        //The defined indices (and corresponding vertices)
        //will be read in groups of three to draw triangles
        this.primitiveType = this.scene.gl.TRIANGLES;
    
        this.initGLBuffers();
    }
        

    display() {
        this.texture.apply();
        super.display();

    }
    
}
