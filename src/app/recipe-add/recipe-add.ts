import { Component, inject, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Recipe } from '../recipe';
import { RecipeModel } from '../models';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-recipe-add',
    imports: [FormField, MatButtonModule],
    templateUrl: './recipe-add.html',
    styleUrl: './recipe-add.css',
})
export class RecipeAdd {
    private readonly recipeService = inject(Recipe);
    private readonly router = inject(Router);

    protected readonly receitaModel = signal({ 
        nome: '', 
        descricao: '', 
        authorEmail: '' 
    });

    protected readonly receitaForm = form(this.receitaModel);

    protected salvarReceita(): void {
        const valores = this.receitaForm().value();

        const novaReceita: RecipeModel = {
            id: Date.now(),
            name: valores.nome,
            description: valores.descricao,
            authorEmail: valores.authorEmail,
            imgUrl: '',
            isFavorited: false,
            ingredients: []
        };

        this.recipeService.adicionarReceita(novaReceita);
        this.router.navigate(['/receita']);
    }
}
