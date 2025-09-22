import { Routes } from '@angular/router';
import { ContactusComponent } from './contactus/contactus.component';
import { ProfileComponent } from './profile/profile.component';
import { HomeComponent } from './home/home.component';
import { ProductsComponent } from './products/products.component';
import { PipesComponent } from './pipes/pipes.component';
import { LocalstorageComponent } from './localstorage/localstorage.component';
import { GetdataComponent } from './getdata/getdata.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';
import { ParameterroutingComponent } from './parameterrouting/parameterrouting.component';
import { PnfComponent } from './pnf/pnf.component';
import { TemplatedrivenComponent } from './templatedriven/templatedriven.component';

import { ReactiveformComponent } from './reactiveform/reactiveform.component';

export const routes: Routes = [
{
    path :'contact',
    component:ContactusComponent

},
{
    path :'profile',
    component : ProfileComponent
},
{
    path : 'home', 
    component : HomeComponent


},
    {
        path : 'products',
        component : ProductsComponent
    },

{
    path:'parameter/:id',
    component : ParameterroutingComponent
    },
    

    {
        path : 'pipe',
        component : PipesComponent
    },
    { path : 'localstorage',
        component: LocalstorageComponent
    },
    {
        path : "getdata",
        component : GetdataComponent,
        children : [
            { path : 'pnf',         
            component : PnfComponent
         }   ]
    },

    {
        path: 'template',
        component : TemplatedrivenComponent
    },
{
    path: 'reactive',
    component: ReactiveformComponent
},
    { path : '**',
        component : PagenotfoundComponent
    }

    
];
