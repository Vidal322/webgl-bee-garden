import { CGFobject } from '../lib/CGF.js';

/**
 * MyParallelepiped
 * @constructor
 * @param scene - Reference to MyScene object
 * @param width - Width of the parallelepiped
 * @param height - Height of the parallelepiped
 * @param depth - Depth of the parallelepiped
 * @param texture - Texture of the parallelepiped
 */
 
export class MyParallelepiped extends CGFobject {
    constructor(scene, width, height, depth, texture = null) {
        super(scene);
        this.width = width;
        this.height = height;
        this.depth = depth;
        this.texture = texture;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [
            // Front face
            -this.width / 2, -this.height / 2, this.depth / 2,  // 0
            this.width / 2, -this.height / 2, this.depth / 2,   // 1
            this.width / 2, this.height / 2, this.depth / 2,    // 2
            -this.width / 2, this.height / 2, this.depth / 2,   // 3
            // Back face
            -this.width / 2, -this.height / 2, -this.depth / 2, // 4
            this.width / 2, -this.height / 2, -this.depth / 2,  // 5
            this.width / 2, this.height / 2, -this.depth / 2,   // 6
            -this.width / 2, this.height / 2, -this.depth / 2,  // 7
        ];

        this.indices = [
            0, 1, 2, 0, 2, 3,  // Front face
            1, 5, 6, 1, 6, 2,  // Right face
            5, 4, 7, 5, 7, 6,  // Back face
            4, 0, 3, 4, 3, 7,  // Left face
            3, 2, 6, 3, 6, 7,  // Top face
            4, 5, 1, 4, 1, 0   // Bottom face
        ];

        this.normals = [
            // Front face
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            // Back face
            0, 0, -1,
            0, 0, -1,
            0, 0, -1,
            0, 0, -1,
            // Right face
            1, 0, 0,
            1, 0, 0,
            1, 0, 0,
            1, 0, 0,
            // Left face
            -1, 0, 0,
            -1, 0, 0,
            -1, 0, 0,
            -1, 0, 0,
            // Top face
            0, 1, 0,
            0, 1, 0,
            0, 1, 0,
            0, 1, 0,
            // Bottom face
            0, -1, 0,
            0, -1, 0,
            0, -1, 0,
            0, -1, 0,
        ];

        this.texCoords = [
            0, 1,
            1, 1,
            1, 0,
            0, 0,
            0, 1,
            1, 1,
            1, 0,
            0, 0
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    display() {
        if (this.texture) {
            this.texture.apply();
        }
        super.display();
    }
}
