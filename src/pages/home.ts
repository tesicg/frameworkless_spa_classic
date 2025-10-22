import { addToCart, getState } from '../store/store'
import type { Product } from '../store/store'
import homeHtml from './home.html?raw'

const renderProducts = (products: Product[]) => {
    const productList = document.getElementById('product-list')!
    productList.innerHTML = products
        .map(
            (product) => `
    <div class="col-md-4 mb-4">
      <div class="card">
        <div class="card-img-top text-center fs-1 p-4">${product.image}</div>
        <div class="card-body">
          <h5 class="card-title">${product.name}</h5>
          <p class="card-text">$${product.price}</p>
          <button class="btn btn-primary" data-product-id="${product.id}">Add to Cart</button>
        </div>
      </div>
    </div>
  `
        )
        .join('')

    document.querySelectorAll('.btn-primary').forEach((button) => {
        button.addEventListener('click', (event) => {
            const productId = (event.target as HTMLElement).dataset.productId
            const product = getState().products.find(
                (p) => p.id === Number(productId)
            )
            if (product) {
                addToCart(product)
            }
        })
    })
}

export const home = () => {
    const app = document.getElementById('app')!
    app.innerHTML = homeHtml
    const { products } = getState()
    renderProducts(products)
}
