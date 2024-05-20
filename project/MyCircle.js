import { CGFobject } from '../lib/CGF.js';

/**
 * MyCircle
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - Number of slices for the definition of the circle
 * @param radius - Radius of the circle
 * @param texture - Texture of the circle
 */

export class MyCircle extends CGFobject {
    constructor(scene, slices, radius, texture) {
        super(scene);
        this.scene = scene;
        this.slices = slices;
        this.radius = radius;
        this.texture = texture;

        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];
    
        const deltaTheta = (2 * Math.PI) / this.slices;
    
        // Center vertex
        this.vertices.push(0, 0, 0);
        this.normals.push(0, 0, 1); // Normals point along the positive z-axis
        this.texCoords.push(0.5, 0.5); // Center of texture
    
        for (let i = 0; i <= this.slices; i++) {
            const theta = i * deltaTheta;
            const x = this.radius * Math.cos(theta);
            const y = this.radius * Math.sin(theta);
    
            this.vertices.push(x, y, 0); // Circle lies in the xy-plane
            this.normals.push(0, 0, 1); // Normals point along the positive z-axis
    
            const u = 0.5 + 0.5 * Math.cos(theta); // Map to texture space [0, 1]
            const v = 0.5 + 0.5 * Math.sin(theta);
            this.texCoords.push(u, v);
        }
    
        // Indices for triangle fan (front side)
        for (let i = 0; i < this.slices; i++) {
            this.indices.push(0, i + 1, i + 2);
        }
    
        // Indices for triangle fan (back side)
        for (let i = this.slices + 1; i > 0; i--) {
            this.indices.push(0, i, i - 1);
        }
    
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
    
    
    display() {
        this.texture.apply();
        super.display();
    }
}
