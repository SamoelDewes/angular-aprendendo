import { Component, computed, inject, signal, OnInit } from '@angular/core';
import { RecipeModel } from '../models';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Recipe } from '../recipe';

@Component({
	selector: 'app-recipe-detail',
	imports: [RouterLink],
	templateUrl: './recipe-detail.html',
	styleUrl: './recipe-detail.css',
})
export class RecipeDetail {

	private readonly route = inject(ActivatedRoute);
	private readonly receitaService = inject(Recipe);


	protected readonly receita = signal<RecipeModel | undefined>(undefined);
	protected readonly porcao = signal(1);

	protected readonly igredientesAjustados = computed(() => {
		const receitaValidador = this.receita();

		if (!receitaValidador) {
			return []
		}

		const porcaoAtual = this.porcao();

		return receitaValidador.ingredients.map(igrediente => ({
			...igrediente,
			quantity: igrediente.quantity * porcaoAtual
		}));
	});

	ngOnInit() {
		const id = this.route.snapshot.paramMap.get('id');

		if (id) {
			this.receita.set(this.receitaService.obterReceitaPorID(Number(id)));
		}
	}

	protected onClickAumentarPorcao(): void {
		this.porcao.update(quantidade => quantidade + 1)
	}

	protected onClickDiminuirPorcao(): void {
		this.porcao.update(quantidade => {
			if (quantidade > 1) {
				return quantidade - 1
			} else {
				return quantidade
			}
		});
	}

}
