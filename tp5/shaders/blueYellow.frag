#ifdef GL_ES
precision highp float;
#endif

varying vec4 vertexPos;
varying vec4 color;

void main() {

    if (vertexPos.y > 0.5) {
        gl_FragColor = vec4 (0.54, 0.54, 0.89, 1.0);
    }
    else {
        gl_FragColor = vec4 (0.89, 0.89, 0.0, 1.0);

    }
}