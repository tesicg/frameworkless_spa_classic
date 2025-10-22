import { getState, subscribe, clearCart, removeFromCart } from '../store/store'
import cartHtml from './cart.html?raw'

const renderCart = () => {
    const cartContent = document.getElementById('cart-content')
    if (!cartContent) return

    const { cart } = getState()

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    )

    console.log('cartContent', cartContent)
    cartContent.innerHTML = `
      <p>Total items: ${totalItems}</p>
      <p>Total price: $${totalPrice.toFixed(2)}</p>
      ${
          cart.length > 0
              ? `
        <ul class="list-group">
          ${cart
              .map(
                  (item) => `
            <li class="list-group-item d-flex justify-content-between align-items-center">
              <div>
                <h5 class="mb-1">${item.name}</h5>
                <p class="mb-1">Quantity: ${item.quantity}</p>
                <p class="mb-1">Price: $${item.price.toFixed(2)}</p>
              </div>
              <button class="btn btn-danger btn-sm" data-product-id="${
                  item.id
              }">Remove</button>
            </li>
          `
              )
              .join('')}
        </ul>
        <button class="btn btn-danger mt-3" id="clear-cart">Clear Cart</button>
      `
              : '<p>Your cart is empty.</p>'
      }
    `

    document.querySelectorAll('.btn-danger').forEach((button) => {
        if (button.id === 'clear-cart') {
            button.addEventListener('click', () => {
                clearCart()
            })
        } else {
            button.addEventListener('click', (event) => {
                const productId = (event.target as HTMLElement).dataset
                    .productId
                if (productId) {
                    removeFromCart(Number(productId))
                }
            })
        }
    })
}

export const about = () => {
    const app = document.getElementById('app')!
    app.innerHTML = cartHtml
    renderCart()
    const unsubscribe = subscribe(renderCart)

    return unsubscribe
}
