import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from '../components/home/home.component';
import { AboutComponent } from '../components/about/about.component';
import { ProductsComponent } from '../components/products/products.component';
import { ContactComponent } from '../components/contact/contact.component';
import { CandlesComponent } from './pages/products/candles/candles.component';
import { DiffusersComponent } from './pages/products/diffusers/diffusers.component';
import { LinenRoomSprayComponent } from './pages/products/linen-room-spray/linen-room-spray.component';
import { ResinGypsumComponent } from './pages/products/resin-gypsum/resin-gypsum.component';
import { SkincareComponent } from './pages/products/skincare/skincare.component';
import { NgModule } from '@angular/core';
import { CartComponent } from '../components/cart/cart.component';

export const routes: Routes = [
    {path: '', component: HomeComponent},
    { path: 'home', component: HomeComponent },
    { path: 'about', component: AboutComponent },
    { path: 'products', component: ProductsComponent },
    { path: 'products/candles', component: CandlesComponent },
  { path: 'products/diffusers', component: DiffusersComponent },
  { path: 'products/resin-gypsum', component: ResinGypsumComponent },
  { path: 'products/linen-room-spray', component: LinenRoomSprayComponent },
  { path: 'products/skincare', component: SkincareComponent },
    { path: 'contact', component: ContactComponent },
    { path: '**', redirectTo: '' },
    {
  path: 'cart',
  component: CartComponent
}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}

