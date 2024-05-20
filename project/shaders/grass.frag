#ifdef GL_ES
precision mediump float;
#endif

varying vec3 v_normal;
varying vec3 v_position;

void main() {
    // Simple shading based on the normal
    vec3 lightDir = normalize(vec3(0.0, 1.0, 1.0));
    float lightIntensity = max(dot(v_normal, lightDir), 0.0);

    // Grass color
    vec3 grassColor = vec3(0.2, 0.8, 0.2);

    // Final color with lighting applied
    gl_FragColor = vec4(grassColor * lightIntensity, 1.0);
}
