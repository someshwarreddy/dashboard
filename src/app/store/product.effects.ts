import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, exhaustMap, of, switchMap, debounceTime, distinctUntilChanged, tap } from 'rxjs';

import * as ProductActions from './product.actions';
import { ProductService } from '../services/product.service';
import { TranslateService } from '@ngx-translate/core';
import { AppMessageService } from '../services/app-message';

@Injectable()
export class ProductEffects {

  private actions$ = inject(Actions);
  private productService = inject(ProductService);
  private appMessage = inject(AppMessageService);
private translate = inject(TranslateService);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProducts),

      exhaustMap(({ page, limit, sort }) =>
        this.productService.getProducts(page, limit, sort).pipe(
          map(({ products, total }) =>
            ProductActions.loadProductsSuccess({
              products,
              total
            })
          ),

          catchError(error =>
            of(
              ProductActions.loadProductsFailure({
                error: error.message
              })
            )
          )
        )
      )
    )
  );

  searchProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.searchProducts),

      debounceTime(500),

      distinctUntilChanged(
        (previous, current) =>
          previous.query === current.query &&
          previous.page === current.page &&
          previous.limit === current.limit &&
          previous.sort === current.sort
      ),

      switchMap(({ query, page, limit, sort }) =>
        this.productService.searchProducts(query, page, limit, sort)
          .pipe(
            map(({ products, total }) =>
              ProductActions.searchProductsSuccess({
                products,
                total
              })
            ),

            catchError(error =>
              of(
                ProductActions.searchProductsFailure({
                  error: error.message
                })
              )
            )
          )
      )
    )
  );
  deleteProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.deleteProduct),
      exhaustMap(({ id }) =>
        this.productService.deleteProduct(id).pipe(
          map(() =>
            ProductActions.deleteProductSuccess({ id })
          ),
          catchError(error =>
            of(
              ProductActions.deleteProductFailure({
                error: error.message
              })
            )
          )
        )
      )
    )
  );
  updateProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.updateProduct),
      switchMap(({ product }) =>
        this.productService.updateProduct(product).pipe(
          map(updatedProduct =>
            ProductActions.updateProductSuccess({
              product: updatedProduct
            })
          ),
          catchError(error =>
            of(
              ProductActions.updateProductFailure({
                error: error.message
              })
            )
          )
        )
      )
    )
  );
  putProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.putProduct),

      switchMap(({ product }) =>
        this.productService.putProduct(product).pipe(

          map(updatedProduct =>
            ProductActions.putProductSuccess({
              product: updatedProduct
            })
          ),

          catchError(error =>
            of(
              ProductActions.putProductFailure({
                error: error.message
              })
            )
          )
        )
      )
    )
  );
  createProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.createProduct),

      switchMap(({ product }) =>
        this.productService.createProduct(product).pipe(


          map(createdProduct => {
            console.log('CREATE SUCCESS:', createdProduct);

            return ProductActions.createProductSuccess({
              product: createdProduct
            });
          }),

          catchError(error =>
            of(
              ProductActions.createProductFailure({
                error: error.message
              })
            )
          )

        )
      )
    )
  );
  loadProduct$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProduct),

      switchMap(({ id }) =>
        this.productService.getProductById(id).pipe(

          map(product =>
            ProductActions.loadProductSuccess({ product })
          ),

          catchError(error =>
            of(
              ProductActions.loadProductFailure({
                error: error.message
              })
            )
          )

        )
      )
    )
  );
  createProductSuccessMessage$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(ProductActions.createProductSuccess),
      tap(() =>
        this.appMessage.success(
          this.translate.instant('messages.productCreated')
        )
      )
    ),
  { dispatch: false }
);

createProductFailureMessage$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(ProductActions.createProductFailure),
      tap(() =>
        this.appMessage.error(
          this.translate.instant('messages.productCreateFailed')
        )
      )
    ),
  { dispatch: false }
);
updateProductSuccessMessage$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(ProductActions.updateProductSuccess),
      tap(() =>
        this.appMessage.success(
          this.translate.instant('messages.productUpdated')
        )
      )
    ),
  { dispatch: false }
);

updateProductFailureMessage$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(ProductActions.updateProductFailure),
      tap(() =>
        this.appMessage.error(
          this.translate.instant('messages.productUpdateFailed')
        )
      )
    ),
  { dispatch: false }
);
deleteProductSuccessMessage$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(ProductActions.deleteProductSuccess),
      tap(() =>
        this.appMessage.success(
          this.translate.instant('messages.productDeleted')
        )
      )
    ),
  { dispatch: false }
);

deleteProductFailureMessage$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(ProductActions.deleteProductFailure),
      tap(() =>
        this.appMessage.error(
          this.translate.instant('messages.productDeleteFailed')
        )
      )
    ),
  { dispatch: false }
);
putProductSuccessMessage$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(ProductActions.putProductSuccess),
      tap(() =>
        this.appMessage.success(
          this.translate.instant('messages.productReplaced')
        )
      )
    ),
  { dispatch: false }
);

putProductFailureMessage$ = createEffect(
  () =>
    this.actions$.pipe(
      ofType(ProductActions.putProductFailure),
      tap(() =>
        this.appMessage.error(
          this.translate.instant('messages.productReplaceFailed')
        )
      )
    ),
  { dispatch: false }
);
}