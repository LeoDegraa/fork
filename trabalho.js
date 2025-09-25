class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo.toLowerCase();
    }

    atacar() {
        let ataque;

        switch (this.tipo) {
            case "mago":
                ataque = "usou magia";
                break;
            case "guerreiro":
                ataque = "usou espada";
                break;
            case "monge":
                ataque = "usou artes marciais";
                break;
            case "ninja":
                ataque = "usou shuriken";
                break;
            default:
                ataque = "fez um ataque desconhecido";
        }

        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

// Testes
const mago = new Heroi("Merlin", 150, "mago");
const guerreiro = new Heroi("Arthur", 35, "guerreiro");
const monge = new Heroi("Shaolin", 40, "monge");
const ninja = new Heroi("Hanzo", 28, "ninja");

mago.atacar();
guerreiro.atacar();
monge.atacar();
ninja.atacar();
