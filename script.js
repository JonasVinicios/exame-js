class Prova {
    constructor(peso, respostasCorretas) {
        this.peso = peso // peso da questâo
        this.respostasCorretas = respostasCorretas // respostas corretas
        this.respostasAlunos = [] // onde guardar respostas dos alunos
    }

    add(respostas) {
        let nota = 0

        for (let i = 0; i < respostas.length; i++) {
            if (respostas[i] === this.respostasCorretas[i]) {
                nota += this.peso[i]
            }
        }
        
        // Normalizar pra nota de  0 a 10
        const pesoTotal = this.peso.reduce((a,b) => a + b, 0)
        nota = (nota / pesoTotal) * 10

        this.respostasAlunos.push(nota)
    }

    avg() {
        const sum = this.respostasAlunos.reduce((a, b) => a + b, 0)
        return sum / this.respostasAlunos.length
    }

    min(count){
        return [...this.respostasAlunos]
        .sort((a, b) => a - b)
        .slice(0, count)
    }

    max(count) {
        return [...this.respostasAlunos]
        .sort((a, b) => b - a)
        .slice(0, count)
    }

    lt(limit) {
        return this.respostasAlunos.filter(nota => nota < limit)
    }
    
    gt(limit) {
        return this.respostasAlunos.filter(nota => nota > limit)
    }
}

