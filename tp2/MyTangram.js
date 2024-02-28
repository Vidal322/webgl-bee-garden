import {CGFobject} from '../lib/CGF.js';
/**
 * MyTangram
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTangram extends CGFobject {
	constructor(scene) {
		super(scene);

	}

    display() {

        var translateDiamond = [
            1.0, 0.0, 0.0, 0.0,
            0.0, 1.0, 0.0, 0.0,
            0.0, 0.0, 1.0, 0.0,
            1.0, 4.0, 0.0, 1.0,
        ];
        
        // Display the diamond
        this.scene.pushMatrix();
        this.scene.multMatrix(translateDiamond);
        this.scene.diamond.display();
        this.scene.popMatrix();
        
        // Display the triangle
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI / 4, 0, 0, 1);
        this.scene.translate(-1, 1, 0);
        this.scene.triangle.display();
        this.scene.popMatrix();

        // Display the parallelogram
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI, 1, 0, 0);
        this.scene.parallelogram.display();
        this.scene.popMatrix();

        // Display the 2 small triangles
        this.scene.pushMatrix();
        this.scene.translate(-3.5, 0, 0);
        this.scene.triangleSmall.display();
        this.scene.popMatrix();
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.scene.translate(-3.5, 1, 0);
        this.scene.triangleSmall.display();
        this.scene.popMatrix();

        // Display the 2 big triangles
        this.scene.triangleBig.display();
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.scene.translate(-1, -3, 0);
        this.scene.triangleBig.display();
        this.scene.popMatrix();
    }
    

}

