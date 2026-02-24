import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Recipe } from '../recipe';
import { RecipeModel } from '../models';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-recipe-add',
    imports: [ReactiveFormsModule, MatButtonModule],
    templateUrl: './recipe-add.html',
    styleUrl: './recipe-add.css',
})
export class RecipeAdd {

    private readonly formBuilder = inject(FormBuilder);
    private readonly recipeService = inject(Recipe);
    private readonly router = inject(Router);

    receitaForm = this.formBuilder.group({
        nome: ['', Validators.required],
        descricao: ['', Validators.required]
    });

    salvarReceita(): void {

        if (this.receitaForm.valid) {
            const valores = this.receitaForm.value;

            const novaReceita: RecipeModel = {
                id: Date.now(),
                name: valores.nome || '',
                description: valores.descricao || '',
                imgUrl: '',
                isFavorited: false,
                ingredients: []
            };

            console.log(this.receitaForm.value);
            this.recipeService.adicionarReceita(novaReceita);

            this.router.navigate(['/receita']);
        }

    }

}
