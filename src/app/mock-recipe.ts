import { RecipeModel } from './models';

export const MOCK_RECIPES: RecipeModel[] = [
	{
		id: 1,
		name: 'Espaguete à Carbonara',
		description: 'Um prato clássico de massa italiana.',
		authorEmail: 'mario@chef.it',
		imgUrl: 'https://placehold.co/600x100/png?text=Espaguete+Carbonara',
		isFavorited: true,
		ingredients: [
			{ name: 'Espaguete', quantity: 200, unit: 'g' },
			{ name: 'Guanciale', quantity: 100, unit: 'g' },
			{ name: 'Gemas de Ovo', quantity: 4, unit: 'un' },
			{ name: 'Queijo Pecorino Romano', quantity: 50, unit: 'g' },
			{ name: 'Pimenta do Reino', quantity: 1, unit: 'colher de chá' },
		],
	},
	{
		id: 2,
		name: 'Salada Caprese',
		description: 'Uma salada italiana simples e refrescante.',
		authorEmail: 'giulia@chef.it',
		imgUrl: 'https://placehold.co/600x100/png?text=Salada+Caprese',
		isFavorited: false,
		ingredients: [
			{ name: 'Tomates', quantity: 4, unit: 'un' },
			{ name: 'Muçarela de Búfala Fresca', quantity: 200, unit: 'g' },
			{ name: 'Manjericão Fresco', quantity: 1, unit: 'maço' },
			{ name: 'Azeite de Oliva Extra Virgem', quantity: 2, unit: 'colheres de sopa' },
		],
	},
];