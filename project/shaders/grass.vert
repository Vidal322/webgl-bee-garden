#ifdef GL_ES
precision mediump float;
#endif

attribute vec3 a_position;
attribute vec3 a_normal;

uniform mat4 uPMatrix;
uniform mat4 uMVMatrix;
uniform mat4 uNMatrix;
uniform float u_time;

varying vec3 v_normal;
varying vec3 v_position;

void main() {
    // Calculate the wind effect
    float wave = sin(a_position.x * 0.1 + u_time) * 0.1;

    // Apply the wind effect to the vertex position
    vec3 modifiedPosition = a_position + vec3(0.0, wave, 0.0);

    // Transform the vertex position to clip space
    gl_Position = uPMatrix * uMVMatrix * vec4(modifiedPosition, 1.0);

    // Pass the normal and position to the fragment shader
    v_normal = (uNMatrix * vec4(a_normal, 0.0)).xyz;
    v_position = modifiedPosition;
}
