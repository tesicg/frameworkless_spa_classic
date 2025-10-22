import { getState, subscribe } from '../store/store'

const render = () => {
    const headerElement = document.getElementById('header')!
    const { cart } = getState()
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

    headerElement.innerHTML = `
    <nav class="navbar">
      <div class="container">
        <a class="navbar-brand" href="/" data-link>Frameworkless SPA Store</a>
        <div class="nav-links">
          <a class="nav-link" href="/" data-link>Products</a>
          <a class="nav-link" href="/contact" data-link>Contact</a>
          <a class="nav-link" href="/cart" data-link>Cart (${totalItems})</a>
        </div>
      </div>
    </nav>
  `
}

export const header = () => {
    render()
    subscribe(render)
}
