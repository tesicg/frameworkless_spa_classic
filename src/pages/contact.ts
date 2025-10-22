import contactHtml from './contact.html?raw'

export const contact = () => {
    const app = document.getElementById('app')!
    app.innerHTML = contactHtml
}
