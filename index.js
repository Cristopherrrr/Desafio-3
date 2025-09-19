class Heroi {
  // O construtor é chamado quando um novo objeto Heroi é criado
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  // O método 'atacar' define a ação do herói
  atacar() {
    let ataque;

    // Estrutura de decisão para definir o ataque com base no tipo do herói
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
        ataque = "usou um ataque indefinido";
    }

    // Exibe a mensagem final
    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

// Criando novos heróis (objetos da classe Heroi)
let heroiMago = new Heroi("Merlin", 1500, "mago");
let heroiGuerreiro = new Heroi("Arthur", 35, "guerreiro");
let heroiMonge = new Heroi("Li Monge", 28, "monge");
let heroiNinja = new Heroi("Hanzo", 22, "ninja");

// Chamando o método 'atacar' para cada herói
heroiMago.atacar();
heroiGuerreiro.atacar();
heroiMonge.atacar();
heroiNinja.atacar();