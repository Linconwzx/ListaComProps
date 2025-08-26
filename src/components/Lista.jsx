import Item from "./Item"

function Lista() {
   
    return (
        <>
  
            <ul>   
                <Item nome="Gravity Falls" ano_lancamento={2012} genero="Mistério" onde_assistir="Disney+"/>
                <img src="/public/GravityFalls.jpg" alt="gravity falls" width={250}/>
                <Item nome="O Segredo Além do Jardim" ano_lancamento={2014} genero="Aventura" onde_assistir="HBO e Prime Video"/>
                <img src="/public/Over_the_Garden_Wall_.jpg" alt="over the garden wall" width={250}/>
                <Item nome="Apenas Um Show" ano_lancamento={2010} genero="Fantasia e Ficção Científica" onde_assistir="Netflix e HBO"/>
                <img src="/public/ApenasUmShow.jpg" alt="apenas um show" width={350}/>
                <Item nome="Hora De Aventura" ano_lancamento={2010} genero="Aventura" onde_assistir="HBO, Netflix e Prime Video"/>
                <img src="/public/HoraDeAventura.jpg" alt="hora de aventura" width={250} />
                <Item nome="Ben 10" ano_lancamento={2005} genero="Ficção Científica" onde_assistir="Netflix, Prime Video e HBO"/>
                <img src="/public/Ben_10.jpg" alt="ben 10" width={250}/>
                <Item nome="Scooby Doo" ano_lancamento={2002} genero="Comédia e Mistério" onde_assistir="Prime Video e HBO"/>
                <img src="/public/ScoobyDoo.jpg" alt="scooby doo" width={250}/>
                <Item nome="Bob Esponja" ano_lancamento={1999} genero="Comédia e Aventura" onde_assistir="Netflix, Paramount e Prime Video"/>
                <img src="/public/esponja.jpg" alt="bob esponja" width={400}/>
                <Item nome="Os Padrinhos Mágicos" ano_lancamento={2001} genero="Fantasia e Comédia" onde_assistir="Paramount"/>
                <img src="/public/PadrinhosMagicos.jpg" alt="padrinhos magicos" width={250}/>
                <Item nome="Pica-Pau e Seus Amigos" ano_lancamento={1981} genero="Comédia" onde_assistir="Netflix"/>
                <img src="/public/Pica_pau.jpg" alt="pica pau" width={250}/>
                <Item nome="Tom e Jerry" ano_lancamento={1940} genero="Comédia" onde_assistir="Netflix"/>
                <img src="/public/Tom_e_Jerry.jpg" alt="tom e jerry" width={400}/>
            </ul>
        </>
    )
}

export default Lista