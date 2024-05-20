import { CGFobject } from '../lib/CGF.js';

/**
 * MyPollen
 * @constructor
 * @param scene - Reference to MyScene object
 * @param x - X coordinate
 * @param y - Y coordinate
 * @param z - Z coordinate
 * @param slices - Number of slices
 * @param stacks - Number of stacks
 * @param radius - Radius of the pollen
 * @param scaleFactorTop - Scale factor for the top hemisphere
 * @param scaleFactorBottom - Scale factor for the bottom hemisphere
 * @param texture - Texture of the pollen
 */
export class MyPollen extends CGFobject {
    constructor(scene, x,y,z,slices, stacks, radius, scaleFactorTop = 1.5, scaleFactorBottom = 1, texture) {
        super(scene);
        this.x = x;
        this.y = y;
        this.z = z;
        this.slices = slices;
        this.stacks = stacks;
        this.radius = radius;
        this.texture = texture;
        this.scaleFactorTop = scaleFactorTop;
        this.scaleFactorBottom = scaleFactorBottom;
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
        var phiInc = Math.PI / this.stacks;
        var thetaInc = 2 * Math.PI / this.slices;
        var s = 0;
        var t = 0;
        var sInc = 1 / this.slices;
        var tInc = 1 / this.stacks;
        var ind = 0;
    
        // Vertices, normals, and texture coordinates
        for (var i = 0; i <= this.stacks; i++) {
            for (var j = 0; j <= this.slices; j++) {
                var x = this.radius * Math.sin(phi) * Math.cos(theta);
                var y = this.radius * Math.cos(phi);
                var z = this.radius * Math.sin(phi) * Math.sin(theta);
    
                var normalX = Math.sin(phi) * Math.cos(theta);
                var normalY = Math.cos(phi);
                var normalZ = Math.sin(phi) * Math.sin(theta);

                // Apply different scale factors to YY for the two hemispheres
                var scaleFactor = i <= this.stacks / 2 ? this.scaleFactorTop : this.scaleFactorBottom;

                this.vertices.push(x, y * scaleFactor, z);
                this.normals.push(normalX, normalY, normalZ);
                this.texCoords.push(s, t);
    
                // Update texture coordinates
                s -= sInc;
                if (j < this.slices) { 
                    theta += thetaInc;
                }
            }
            // Update texture coordinates for the next stack
            t += tInc;
            s = 0;
            phi += phiInc;
        }
        
        // Indices
        for (var i = 0; i < this.stacks; i++) {
            for (var j = 0; j < this.slices; j++) {
                this.indices.push(ind, ind + this.slices + 2 , ind + this.slices + 1);
                this.indices.push(ind, ind + 1, ind + this.slices + 2);
                ind++;
            }
            ind++;
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    display() {
        if (this.texture != null) {
            this.texture.apply();
        } 
        this.scene.pushMatrix();
        this.scene.translate(this.x, this.y, this.z);
        this.scene.rotate(Math.PI/2, 0, 0, 1);
        super.display();
        this.scene.popMatrix();
    }
}