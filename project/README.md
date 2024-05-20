# CG 2023/2024

## Grupo T02G09
José Francisco Reis Pedreiras Neves Veiga (up202108753)
Pedro Vidal Marcelino (up202108754)

## Objetivos
O objetivo deste trabalho prático foi a criação de um ambiente complexo, composto por vários objetos, com diferentes texturas e materiais, e animações, de modo a testar e pôr em prática os conhecimentos adquiridos nas aulas práticas ao longo do semestre, entre as quais a definição de objetos, a aplicação de texturas e materiais, a criação de animações e a utilização de shaders.   

## Notas
Implementámos quase todas as funcionalidades pedidas, exceto a trajetória parabólica da abelha. Para a implementarmos seria necessário calcular o tempo de voo da abelha desde a sua posição até à colmeia, para parametrizar a trajetória e calcular a sua aceleração vertical, que atualizaria a velocidade a cada chamada recorrente à funcão `update`.

Instruções para movimentar a abelha:
- W: acelera a abelha para a frente
- S: desacelera a abelha
- A: roda a abelha para a esquerda
- D: roda a abelha para a direita
- F: desce a abelha
- P: sobe a abelha

Se encontrar uma flor, a abelha irá parar. Premindo a tecla P, a abelha irá agarrar no pólen e subir com ele.
Para deixar o pólen na colmeia, basta premir a tecla O.
