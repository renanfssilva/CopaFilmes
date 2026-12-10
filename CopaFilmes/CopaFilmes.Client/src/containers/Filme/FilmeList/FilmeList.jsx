import React, { Component } from 'react';
import Aux from '../../../hoc/Auxiliary/Auxiliary';

class FilmeList extends Component {
    render() {
        return (
            <Aux>
                <div className="p-5 mb-4 bg-light rounded-3">
                    <h5 className="text-center">CAMPEONATO DE FILMES</h5>
                    <h1 className="text-center"><strong>Resultado Final</strong></h1>
                    <hr />
                    <p className="text-center">Veja o resultado final do Campeonato de filmes de forma simples e rápida</p>
                </div>
            </Aux>
        )
    }
}

export default FilmeList;