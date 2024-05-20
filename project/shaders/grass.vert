#ifdef GL_ES
precision mediump float;
#endif

attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uPMatrix;
uniform mat4 uMVMatrix;
uniform mat4 uNMatrix;
uniform float u_time;

varying vec3 v_normal;
varying vec3 v_position;
varying vec2 vTextureCoord;

void main() {
    // Calculate the wind effect
    float wave = sin(aVertexPosition.y * 0.1 + u_time) * 0.1; // Apply wind effect to the y-coordinate

    // Apply the wind effect to the front of the grass (modify only z-coordinate)
    vec3 modifiedPosition = aVertexPosition;
    modifiedPosition.z += wave;

    // Transform the vertex position to clip space
    gl_Position = uPMatrix * uMVMatrix * vec4(modifiedPosition, 1.0);

    // Pass the normal and position to the fragment shader
    v_normal = (uNMatrix * vec4(aVertexNormal, 0.0)).xyz;
    v_position = modifiedPosition;

    // Pass the texture coordinates to the fragment shader
    vTextureCoord = aTextureCoord;
}





