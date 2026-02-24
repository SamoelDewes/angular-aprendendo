import { Routes } from '@angular/router';
import { RecipeList } from './recipe-list/recipe-list';
import { RecipeDetail } from './recipe-detail/recipe-detail';
import { RecipeAdd } from './recipe-add/recipe-add';

export const routes: Routes = [

    {path: 'receita', component: RecipeList},

    {path: 'nova-receita', component: RecipeAdd},

    {path: 'receita/:id', component: RecipeDetail},

    {path: '', redirectTo: 'receita', pathMatch: 'full'}

];
