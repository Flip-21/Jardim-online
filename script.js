/* ==========================================
   DADOS DAS PLANTAS
========================================== */

const plantas = [

    {
        categoria: "sol",

        nomePopular: "Bromélia-imperial",

        nomeCientifico: "Alcantarea imperialis",

        imagem: "imagens/bromelia-imperial.jpg",

        habitat:
            "Áreas rochosas e encostas da Mata Atlântica, principalmente em regiões serranas.",

        caracteristica:
            "Forma uma grande roseta de folhas rígidas, podendo atingir mais de 1,5 m de diâmetro.",

        importancia:
            "É muito utilizada como planta ornamental devido ao seu grande porte e aparência exótica."
    },


    {
        categoria: "sol",

        nomePopular: "Pitaya-da-praia",

        nomeCientifico: "Selenicereus setaceus",

        imagem: "imagens/pitaya-da-praia.jpg",

        habitat:
            "Matas, restingas e áreas costeiras, geralmente em locais quentes e bem iluminados.",

        caracteristica:
            "É um cacto trepador, com caules alongados e flores grandes e claras que abrem durante a noite.",

        importancia:
            "Produz frutos comestíveis, conhecidos como pitaya, que podem ser consumidos frescos e utilizados na produção de sucos e outros alimentos."
    },


    {
        categoria: "sol",

        nomePopular: "Ipê-amarelo",

        nomeCientifico: "Handroanthus albus",

        imagem: "imagens/ipe-amarelo.jpg",

        habitat:
            "Florestas, matas e áreas abertas de clima tropical e subtropical.",

        caracteristica:
            "Árvore de médio a grande porte, com flores amarelas que surgem geralmente após a queda das folhas.",

        importancia:
            "Sua madeira é utilizada na construção civil, na fabricação de móveis e em obras externas por ser resistente e durável."
    },


    /* ==========================================
       SOMBRA
    ========================================== */

    {
        categoria: "sombra",

        nomePopular: "Maranta-triostar",

        nomeCientifico: "Stromanthe thalia",

        imagem: "imagens/maranta-triostar.jpg",

        habitat:
            "Sub-bosque de florestas úmidas, em locais de luz filtrada ou sombra.",

        caracteristica:
            "Possui folhas grandes e coloridas, com tons de verde, creme, rosa e bordô.",

        importancia:
            "É bastante utilizada como planta ornamental, principalmente em jardins e ambientes internos com pouca luz."
    },


    {
        categoria: "sombra",

        nomePopular: "Véu-de-noiva",

        nomeCientifico: "Rudgea jasminoides",

        imagem: "imagens/veu-de-noiva.jpg",

        habitat:
            "Sub-bosque úmido e sombreado das florestas.",

        caracteristica:
            "É um arbusto de pequeno porte, com folhas verdes e pequenas flores brancas.",

        importancia:
            "Produz frutos que podem contribuir para a alimentação da fauna, especialmente de animais que vivem no sub-bosque."
    },


    {
        categoria: "sombra",

        nomePopular: "Caeté",

        nomeCientifico: "Heliconia spp.",

        imagem: "imagens/caete.jpg",

        habitat:
            "Áreas úmidas e sombreadas do sub-bosque, principalmente próximas a cursos d'água.",

        caracteristica:
            "Possui folhas grandes e inflorescências coloridas e vistosas.",

        importancia:
            "Suas flores fornecem néctar para beija-flores e outros polinizadores, além de ser utilizada como planta ornamental."
    },


    /* ==========================================
       ÚMIDO
    ========================================== */

    {
        categoria: "umido",

        nomePopular: "Guanandi",

        nomeCientifico: "Calophyllum brasiliense",

        imagem: "imagens/guanandi.jpg",

        habitat:
            "Áreas úmidas, várzeas e margens de rios e lagoas.",

        caracteristica:
            "Árvore de médio a grande porte, com folhas verdes, brilhantes e resistentes.",

        importancia:
            "Sua madeira é utilizada na fabricação de móveis e na construção civil, além de ser valorizada por sua durabilidade."
    },


    {
        categoria: "umido",

        nomePopular: "Caxeta",

        nomeCientifico: "Tabebuia cassinoides",

        imagem: "imagens/caxeta.jpg",

        habitat:
            "Áreas alagadas ou com solo permanentemente úmido, principalmente em planícies costeiras.",

        caracteristica:
            "Árvore de porte médio, adaptada a solos encharcados.",

        importancia:
            "Sua madeira leve é utilizada na fabricação de lápis, brinquedos, caixas e objetos artesanais."
    },


    {
        categoria: "umido",

        nomePopular: "Samambaiaçu",

        nomeCientifico: "Dicksonia sellowiana",

        imagem: "imagens/samambaiacu.jpg",

        habitat:
            "Florestas úmidas e regiões serranas, principalmente em locais com alta umidade.",

        caracteristica:
            "Samambaia de grande porte, com um tronco formado pela acumulação de raízes e restos de folhas.",

        importancia:
            "Foi muito explorada para produção de vasos de xaxim, atividade que contribuiu para sua ameaça de extinção e hoje é proibida."
    }

];


/* ==========================================
   CRIAÇÃO DAS CARTAS
========================================== */

function criarCarta(planta) {

    const carta = document.createElement("div");

    carta.classList.add("carta");


    carta.innerHTML = `

        <div class="carta-conteudo">


            <!-- ========================
                 FRENTE
            ========================= -->

            <div class="carta-frente">

                <div class="moldura">


                    <div class="imagem-container">

                        <img
                            src="${planta.imagem}"
                            alt="${planta.nomePopular}"
                        >

                    </div>


                    <h2>
                        ${planta.nomePopular}
                    </h2>


                    <p class="categoria">
                        Coleção de Plantas
                    </p>


                </div>

            </div>


            <!-- ========================
                 VERSO
            ========================= -->

            <div class="carta-verso">

                <div class="moldura">


                    <h2>
                        ${planta.nomePopular}
                    </h2>


                    <div class="informacoes">


                        <p>

                            <strong>
                                Nome científico
                            </strong>

                            <br>

                            <em>
                                ${planta.nomeCientifico}
                            </em>

                        </p>


                        <p>

                            <strong>
                                Habitat
                            </strong>

                            <br>

                            ${planta.habitat}

                        </p>


                        <p>

                            <strong>
                                Característica
                            </strong>

                            <br>

                            ${planta.caracteristica}

                        </p>


                        <p>

                            <strong>
                                Uso / Importância
                            </strong>

                            <br>

                            ${planta.importancia}

                        </p>


                    </div>


                    <p class="clique-voltar">

                        Clique para voltar

                    </p>


                </div>

            </div>

        </div>

    `;


    /* ==========================================
       CLIQUE PARA VIRAR
    ========================================== */

    carta.addEventListener("click", function () {

        carta.classList.toggle("virada");

    });


    return carta;

}


/* ==========================================
   COLOCA AS CARTAS NO SITE
========================================== */

function carregarPlantas() {


    const colecaoSol =
    document.getElementById("colecao-sol");


    const colecaoSombra =
        document.getElementById("colecao-sombra");


    const colecaoUmido =
        document.getElementById("colecao-umido");


    plantas.forEach(function (planta) {


        const carta = criarCarta(planta);


        if (planta.categoria === "sol") {

    colecaoSol.appendChild(carta);

}


        else if (planta.categoria === "sombra") {

            colecaoSombra.appendChild(carta);

        }


        else if (planta.categoria === "umido") {

            colecaoUmido.appendChild(carta);

        }

    });

}


/* ==========================================
   INICIA O SITE
========================================== */

carregarPlantas();