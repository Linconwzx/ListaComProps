import PropTypes from "prop-types"

function Item({nome, ano_lancamento, genero, onde_assistir}) {
    
    return(
        <>
            <li><h2>{nome} - {ano_lancamento} - {genero} - {onde_assistir}</h2></li>
        </>
    )
}

Item.propType = {
    nome: PropTypes.string,
    ano_lancamento: PropTypes.number,
    genero: PropTypes.string,
    onde_assistir: PropTypes.string
}

export default Item