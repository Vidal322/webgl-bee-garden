import { CGFscene, CGFcamera, CGFaxis, CGFappearance, CGFshader, CGFtexture } from "../lib/CGF.js";
import { MyPlane } from "./MyPlane.js";
import { MyPanorama } from "./MyPanorama.js";
import { MyRockSet } from "./MyRockSet.js";
import { MyBee } from "./MyBee.js";
import { MyGarden } from "./MyGarden.js";
import { MyPollen } from "./MyPollen.js";
import { MyHive } from "./MyHive.js";
import { MySphere } from "./MySphere.js";
import { MyGrassMatrix } from "./MyGrassMatrix.js";

/**
 * MyScene
 * @constructor
 */
export class MyScene extends CGFscene {

  constructor() {
    super();
    this.pollens = [];
  }

  init(application) {
    super.init(application);
    
    this.initCameras();
    this.initLights();

    //Background color
    this.gl.clearColor(0.0, 0.0, 0.0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    // Activate alpha-blending
    this.gl.blendFunc(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA)
    this.gl.enable(this.gl.BLEND)

    this.enableTextures(true);

    this.texture = new CGFtexture(this, "images/grass.jpg");
    this.appearance = new CGFappearance(this);
    this.appearance.setTexture(this.texture);
    this.appearance.setTextureWrap('REPEAT', 'REPEAT');
    
    this.earthTexture = new CGFappearance(this);
    this.earthTexture.setAmbient(0.8, 0.8, 0.8, 1);
    this.earthTexture.setDiffuse(0.9, 0.9, 0.9, 1);
    this.earthTexture.setSpecular(0.1, 0.1, 0.1, 1);
    this.earthTexture.setShininess(10.0);
    this.earthTexture.loadTexture('images/earth.jpg');
    this.earthTexture.setTextureWrap('REPEAT', 'REPEAT');

    this.panoramaTexture = new CGFappearance(this);
    this.panoramaTexture.setAmbient(0.8, 0.8, 0.8, 1);
    this.panoramaTexture.setDiffuse(0.9, 0.9, 0.9, 1);
    this.panoramaTexture.setSpecular(0.1, 0.1, 0.1, 1);
    this.panoramaTexture.setShininess(10.0);
    this.panoramaTexture.loadTexture('images/panorama.jpg');
    this.panoramaTexture.setTextureWrap('REPEAT', 'REPEAT');  

    this.beeTexture = new CGFappearance(this);
    this.beeTexture.setAmbient(0.8, 0.8, 0.8, 1);
    this.beeTexture.setDiffuse(0.9, 0.9, 0.9, 1);
    this.beeTexture.setSpecular(0.1, 0.1, 0.1, 1);
    this.beeTexture.setShininess(10.0);
    this.beeTexture.loadTexture('images/bee.jpeg');
    this.beeTexture.setTextureWrap('REPEAT', 'REPEAT');
    
    this.blackColor = new CGFappearance(this);
    this.blackColor.setAmbient(0, 0, 0, 1);
    this.blackColor.setDiffuse(0, 0, 0, 1);
    this.blackColor.setSpecular(0, 0, 0, 1);
    this.blackColor.setShininess(10.0);
  
    this.wingTexture = new CGFappearance(this);
    this.wingTexture.setAmbient(0.8, 0.8, 0.8, 0.3);
    this.wingTexture.setDiffuse(0.9, 0.9, 0.9, 0.3);
    this.wingTexture.setSpecular(0.1, 0.1, 0.1,0.3);
    this.wingTexture.setShininess(10.0);
    this.wingTexture.loadTexture('images/wing.jpg');
    this.wingTexture.setTextureWrap('REPEAT', 'REPEAT');
    
    this.pollenTexture = new CGFappearance(this);
    this.pollenTexture.setAmbient(0.8, 0.8, 0.8, 1);
    this.pollenTexture.setDiffuse(0.9, 0.9, 0.9, 1);
    this.pollenTexture.setSpecular(0.1, 0.1, 0.1, 1);
    this.pollenTexture.setShininess(10.0);
    this.pollenTexture.loadTexture('images/pollen.jpeg');
    this.pollenTexture.setTextureWrap('REPEAT', 'REPEAT');

    this.hiveTexture = new CGFappearance(this);
    this.hiveTexture.setAmbient(0.8, 0.8, 0.8, 1);
    this.hiveTexture.setDiffuse(0.9, 0.9, 0.9, 1);
    this.hiveTexture.setSpecular(0.1, 0.1, 0.1, 1);
    this.hiveTexture.setShininess(10.0);
    this.hiveTexture.loadTexture('images/hive.jpeg');
    this.hiveTexture.setTextureWrap('REPEAT', 'REPEAT');

    this.hiveEntranceTexture = new CGFappearance(this);
    this.hiveEntranceTexture.setAmbient(0.2, 0.2, 0.2, 1);
    this.hiveEntranceTexture.setDiffuse(0.5,0.5,0.5, 1);
    this.hiveEntranceTexture.setSpecular(0.1, 0.1, 0.1, 1);
    this.hiveEntranceTexture.setShininess(10.0);
    this.hiveEntranceTexture.loadTexture('images/hive.jpeg');
    this.hiveEntranceTexture.setTextureWrap('REPEAT', 'REPEAT');

    this.grassColor = [0.0, 1.0, 0.0];
    this.grassMaterial = new CGFappearance(this);
    this.grassMaterial.setAmbient(this.grassColor[0], this.grassColor[1], this.grassColor[2], 1);
    this.grassMaterial.setDiffuse(this.grassColor[0], this.grassColor[1], this.grassColor[2], 1);
    this.grassMaterial.setSpecular(this.grassColor[0], this.grassColor[1], this.grassColor[2], 1);
    this.grassMaterial.setShininess(10.0);
    this.grassMaterial.loadTexture('images/grass.jpg');
    this.grassMaterial.setTextureWrap('REPEAT', 'REPEAT');

    this.grassShader = new CGFshader(this.gl, "shaders/grass.vert", "shaders/grass.frag");

    this.rockTexture = new CGFappearance(this);
    this.rockTexture.setAmbient(0.8, 0.8, 0.8, 1);
    this.rockTexture.setDiffuse(0.9, 0.9, 0.9, 1);
    this.rockTexture.setSpecular(0.1, 0.1, 0.1, 1);
    this.rockTexture.setShininess(10.0);
    this.rockTexture.loadTexture('images/rock.jpeg');
    this.rockTexture.setTextureWrap('REPEAT', 'REPEAT');

    //Initialize scene objects
    this.axis = new CGFaxis(this);
    this.plane = new MyPlane(this,30);
    this.panorama = new MyPanorama(this, 16, 16, 200, this.panoramaTexture);
    this.sphere = new MySphere(this, 16, 8, 10, this.earthTexture, false);
    this.rockSet = new MyRockSet(this, 4, 3, this.rockTexture);
    this.bee = new MyBee(this, 5,10,5, Math.PI/ 4,[0,0,0], this.beeTexture, this.blackColor, this.wingTexture, this.blackColor, this.   pollenTexture);
    this.garden = new MyGarden(this, 5, 5);
    this.pollen = new MyPollen(this,0,2,0, 16, 8, 0.5, 0.5, 0.5, this.pollenTexture);
    this.grassMatrix = new MyGrassMatrix(this);
    this.hive = new MyHive(this, 20, 4, 20,16, 8, 5, 2, this.hiveTexture, this.hiveEntranceTexture, this.pollenTexture);

    this.gravity = 5;

    //initialize pollens
    for (let i = 0; i <5; i++) {
      for (let j = 0; j < 5; j++) {
        var flower =  this.garden.flowers[i][j]
        var x = i * 4;
        var y = flower.flowerHeight;
        var z = j * 4;
        let pollen = new MyPollen(this, x, y, z, 16, 8, flower.receptacleRadius, 0.5, 0.5, this.pollenTexture);
        this.pollens.push(pollen);
      }
    }

    //Objects connected to MyInterface
    this.displayAxis = true;

    this.displayPlane = false;
    this.displayPanorama = false;
    this.displayGarden = false;
    this.displayPollen = false;
    this.displayRockSet = false;
    this.displayBee = false;
    this.displayHive = false;
    this.displaySphere = false;
    this.displayGrassMatrix = true;

    this.speedFactor = 1;
    this.scaleFactor = 1;


    this.setUpdatePeriod(20);
  }

  initLights() {
    this.lights[0].setPosition(15, 0, 5, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].setAmbient(1,1,1,1);
    this.lights[0].enable();
    this.lights[0].update();
  }

  initCameras() {
    this.camera = new CGFcamera(
      1.0,
      0.1,
      1000,
      vec3.fromValues(50, 10, 15),
      vec3.fromValues(0, 0, 0)
    );
  }

  setDefaultAppearance() {
    this.setAmbient(0.2, 0.4, 0.8, 1.0);
    this.setDiffuse(0.2, 0.4, 0.8, 1.0);
    this.setSpecular(0.2, 0.4, 0.8, 1.0);
    this.setShininess(10.0);
  }

  display() {
    // ---- BEGIN Background, camera and axis setup
    // Clear image and depth buffer everytime we update the scene
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    // Initialize Model-View matrix as identity (no transformation
    this.updateProjectionMatrix();
    this.loadIdentity();
    // Apply transformations corresponding to the camera position relative to the origin
    this.applyViewMatrix();

    // Draw axis
    if (this.displayAxis) this.axis.display();

    // ---- BEGIN Primitive drawing section    
    
    if (this.displaySphere) this.sphere.display();

    if (this.displayPlane) {
      this.pushMatrix();
      this.appearance.apply();
      this.translate(0,-1,0);
      this.scale(400,400,400);
      this.rotate(-Math.PI/2.0,1,0,0);
      this.plane.display();
      this.popMatrix();
    }

    if (this.displayPanorama) {
      this.pushMatrix();
      this.translate(this.camera.position[0], this.camera.position[1], this.camera.position[2]);
      this.panorama.display();
      this.popMatrix();
    }

    if (this.displayGarden) this.garden.display();

    if (this.displayPollen) {
      for (let pollen of this.pollens) {
        pollen.display();
      }
    }

    if (this.displayRockSet) {
      this.pushMatrix(); 
      this.translate(21, 3, 20.5);
      this.scale(0.4, 0.4, 0.4);
      this.rockSet.display();
      this.popMatrix();
    }

    if (this.displayBee) {
      this.pushMatrix();
      this.scale(this.scaleFactor, this.scaleFactor, this.scaleFactor);
      this.bee.display();
      this.popMatrix();
    }

    if (this.displayHive) {
      this.hive.display();
    }
    
    if (this.displayGarden) {
      this.garden.display();
    }

    if (this.displayGrassMatrix) {
      
      this.pushMatrix();
      this.grassMaterial.apply();
      this.setActiveShader(this.grassShader);
      this.grassShader.setUniformsValues({
        u_time: performance.now() * 0.001
    });
      this.grassMatrix.display();
      this.setActiveShader(this.defaultShader);
      this.popMatrix();
    }

    // ---- END Primitive drawing section
  }

    checkKeys() {
      var text="Keys pressed: ";

      var keysPressed=false;
      // Check for key codes e.g. in https://keycode.info/
      if (this.gui.isKeyPressed("KeyW")) {
        
          this.bee.accelerate(0.00000000000001 * this.speedFactor);
          text+=" W ";
          keysPressed=true;
      }
      if (this.gui.isKeyPressed("KeyS")) {
          this.bee.accelerate(-0.00000000000001 * this.speedFactor);
          text+=" S ";
          keysPressed=true;
      }
      if (this.gui.isKeyPressed("KeyA")) {
          this.bee.turn(Math.PI/45 * this.speedFactor);
          text+=" A ";
          keysPressed=true;
      }
      if (this.gui.isKeyPressed("KeyD")) {
          this.bee.turn(-Math.PI/45 * this.speedFactor);
          text+=" D ";
          keysPressed=true;
      }
      if (this.gui.isKeyPressed("KeyR")) {
          this.bee.reset();
          text+=" R ";
          keysPressed=true;
      }
      if (this.gui.isKeyPressed("KeyF")) {
          this.bee.lower(-0.00000000000001 * this.speedFactor);
          text+=" F ";
          keysPressed=true;
      }

      if (this.gui.isKeyPressed("KeyP")) {
          this.bee.raise(0.00000000000001 * this.speedFactor);
          text+=" P ";
          keysPressed=true;
      }

      if (this.gui.isKeyPressed("KeyO")) {
          this.bee.return();
          text+=" O ";
          keysPressed=true;
      }

      if (keysPressed)
          console.log(text);
    }

    update(t) {
      this.ellapsedTime += t;
      this.checkKeys();
      this.bee.update(t);
    }

}
