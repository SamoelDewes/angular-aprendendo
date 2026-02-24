import { Injectable } from '@angular/core';
import { RecipeModel } from './models';
import { MOCK_RECIPES } from './mock-recipe';

@Injectable({
    providedIn: 'root',
})
export class Recipe {

    private listaReceita = [...MOCK_RECIPES];

    readonly receitaAtual = MOCK_RECIPES[0];

    obterReceitas(filtro: string): RecipeModel[] {
        if (!filtro) {
            return this.listaReceita;
        }
        return this.listaReceita.filter(receita => receita.name.toLocaleLowerCase().includes(filtro));
    }

    obterReceitaPorID(id: number): RecipeModel | undefined {
        return this.listaReceita.find(receita => receita.id === id);
    }

    adicionarReceita(novaReceita: RecipeModel): void {
        this.listaReceita.push(novaReceita);
    }

}
