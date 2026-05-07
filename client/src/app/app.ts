import { Component, inject } from "@angular/core";
import { Nav } from "../layout/nav/nav";
import { Router, RouterOutlet } from '@angular/router';
import { NgxSonnerToaster } from 'ngx-sonner';
import { ConfirmDialog } from "../shared/confirm-dialog/confirm-dialog";

@Component({
  selector: 'app-root',
  imports: [
    Nav,
    RouterOutlet,
    NgxSonnerToaster,
    ConfirmDialog
],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App{
  protected router = inject(Router)

}
