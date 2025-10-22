import { home } from '../pages/home'
import { about } from '../pages/cart'
import { contact } from '../pages/contact'

export const routes: { [key: string]: () => (() => void) | void } = {
    '/': home,
    '/cart': about,
    '/contact': contact,
}
