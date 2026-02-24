import { Component, computed, inject, input, signal } from '@angular/core';

import { RecipeModel } from '../models';
import { FormsModule } from '@angular/forms';
import { Recipe } from '../recipe';
import { RouterLink } from '@angular/router';


@Component({
    selector: 'app-recipe-list',
    imports: [FormsModule, RouterLink],
    templateUrl: './recipe-list.html',
    styleUrl: './recipe-list.css',
})
export class RecipeList {

    private readonly recipeService = inject(Recipe);

    protected readonly searchTerm = signal('');

    protected filteredRecipes = computed(() => {
        const filtro = this.searchTerm().toLocaleLowerCase();      

        return this.recipeService.obterReceitas(filtro); 
    });

    protected readonly receitaAtual = signal<RecipeModel>(this.recipeService.receitaAtual);
}
