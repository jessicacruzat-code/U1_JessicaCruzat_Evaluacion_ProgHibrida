export abstract class FiguraGeometrica {
    radio: number;
    ladoA: number;
    ladoB: number;
    ladoC: number;
    pi: number = 3.1416

    constructor(radio: number, ladoA: number, ladoB: number, ladoC: number) {
        this.radio = radio
        this.ladoA = ladoA
        this.ladoB = ladoB
        this.ladoC = ladoC
    }
    abstract calcularFiguraGeometrica(): number
}

export class FiguraCirculo extends FiguraGeometrica {
    constructor(radio: number) {
        super(radio, 0, 0, 0);
    }
    override calcularFiguraGeometrica(): number {
        return 2 * this.pi * this.radio 
    }
}
export class FiguraTriangulo extends FiguraGeometrica {
    constructor(ladoA: number, ladoB: number, ladoC: number) {
    super(0, ladoA, ladoB, ladoC);
    }
    override calcularFiguraGeometrica(): number {
        return this.ladoA + this.ladoB + this.ladoC;             
    }
}